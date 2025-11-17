
import { useState, useCallback, useRef } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Blob } from '@google/genai';
import { TranscriptEntry } from '../types';
import { NEXUS_COUNSELOR_PROMPT } from '../constants';

// --- Audio Utility Functions ---

function encode(bytes: Uint8Array): string {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function createBlob(data: Float32Array): Blob {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
        int16[i] = data[i] * 32768;
    }
    return {
        data: encode(new Uint8Array(int16.buffer)),
        mimeType: 'audio/pcm;rate=16000',
    };
}


export const useNexusCounselor = () => {
    const [isSessionActive, setIsSessionActive] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [transcript, setTranscript] = useState<TranscriptEntry[]>([
        { speaker: 'system', text: 'Welcome. I am Consejero Nexus. How can I help you reflect today?' }
    ]);
    
    const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
    
    const currentInputTranscriptionRef = useRef('');
    const currentOutputTranscriptionRef = useRef('');
    const nextAudioStartTimeRef = useRef(0);

    const stopSession = useCallback(() => {
        if (sessionPromiseRef.current) {
            sessionPromiseRef.current.then(session => {
                session.close();
            }).catch(console.error);
        }

        if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach(track => track.stop());
            mediaStreamRef.current = null;
        }

        if (scriptProcessorRef.current) {
            scriptProcessorRef.current.disconnect();
            scriptProcessorRef.current = null;
        }

        if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
            inputAudioContextRef.current.close().catch(console.error);
        }
        if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
             for (const source of audioSourcesRef.current.values()) {
                source.stop();
            }
            audioSourcesRef.current.clear();
            outputAudioContextRef.current.close().catch(console.error);
        }

        setIsSessionActive(false);
        setIsConnecting(false);
        sessionPromiseRef.current = null;
        console.log("Session stopped and resources cleaned up.");
    }, []);
    

    const startSession = useCallback(async () => {
        setIsConnecting(true);
        setTranscript(prev => [...prev, { speaker: 'system', text: 'Connecting to session...' }]);
        
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            
            // Setup audio contexts
            inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            nextAudioStartTimeRef.current = 0;

            const sessionPromise = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: async () => {
                        console.log('Session opened.');
                        setIsConnecting(false);
                        setIsSessionActive(true);
                        setTranscript(prev => [...prev, { speaker: 'system', text: 'Connection established. I am listening.' }]);
                        
                        try {
                            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                            mediaStreamRef.current = stream;
                            if (!inputAudioContextRef.current || inputAudioContextRef.current.state === 'closed') return;
                            
                            const source = inputAudioContextRef.current.createMediaStreamSource(stream);
                            const scriptProcessor = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
                            scriptProcessorRef.current = scriptProcessor;

                            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
                                const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                                const pcmBlob = createBlob(inputData);
                                sessionPromiseRef.current?.then((session) => {
                                    session.sendRealtimeInput({ media: pcmBlob });
                                });
                            };

                            source.connect(scriptProcessor);
                            scriptProcessor.connect(inputAudioContextRef.current.destination);

                        } catch (err) {
                            console.error('Microphone access denied:', err);
                            setTranscript(prev => [...prev, { speaker: 'system', text: 'Error: Microphone access was denied. Please allow microphone access to continue.' }]);
                            stopSession();
                        }
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        if (message.serverContent?.inputTranscription) {
                            currentInputTranscriptionRef.current += message.serverContent.inputTranscription.text;
                        }
                        if (message.serverContent?.outputTranscription) {
                            currentOutputTranscriptionRef.current += message.serverContent.outputTranscription.text;
                        }

                        if (message.serverContent?.turnComplete) {
                            const fullInput = currentInputTranscriptionRef.current.trim();
                            const fullOutput = currentOutputTranscriptionRef.current.trim();
                            if(fullInput) setTranscript(prev => [...prev, { speaker: 'user', text: fullInput }]);
                            if(fullOutput) setTranscript(prev => [...prev, { speaker: 'model', text: fullOutput }]);
                            currentInputTranscriptionRef.current = '';
                            currentOutputTranscriptionRef.current = '';
                        }

                        const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
                        if (audioData && outputAudioContextRef.current && outputAudioContextRef.current.state === 'running') {
                            const decodedAudio = decode(audioData);
                            const audioBuffer = await decodeAudioData(decodedAudio, outputAudioContextRef.current, 24000, 1);
                            
                            const nextStartTime = Math.max(nextAudioStartTimeRef.current, outputAudioContextRef.current.currentTime);
                            const source = outputAudioContextRef.current.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputAudioContextRef.current.destination);
                            
                            source.addEventListener('ended', () => {
                                audioSourcesRef.current.delete(source);
                            });
                            source.start(nextStartTime);
                            nextAudioStartTimeRef.current = nextStartTime + audioBuffer.duration;
                            audioSourcesRef.current.add(source);
                        }

                        if (message.serverContent?.interrupted) {
                             for (const source of audioSourcesRef.current.values()) {
                                source.stop();
                            }
                            audioSourcesRef.current.clear();
                            nextAudioStartTimeRef.current = 0;
                        }
                    },
                    onerror: (e: ErrorEvent) => {
                        console.error('Session error:', e);
                        setTranscript(prev => [...prev, { speaker: 'system', text: `An error occurred: ${e.message}. Please try again.` }]);
                        stopSession();
                    },
                    onclose: () => {
                        console.log('Session closed.');
                        if(isSessionActive) {
                           setTranscript(prev => [...prev, { speaker: 'system', text: 'Session has ended.' }]);
                        }
                        stopSession();
                    },
                },
                config: {
                    responseModalities: [Modality.AUDIO],
                    speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
                    systemInstruction: NEXUS_COUNSELOR_PROMPT,
                    inputAudioTranscription: {},
                    outputAudioTranscription: {},
                },
            });
            sessionPromiseRef.current = sessionPromise;

        } catch (error) {
            console.error("Failed to start session:", error);
            setIsConnecting(false);
            setTranscript(prev => [...prev, { speaker: 'system', text: 'Failed to initialize session. Please check your API key and refresh.' }]);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { isSessionActive, isConnecting, transcript, startSession, stopSession };
};
