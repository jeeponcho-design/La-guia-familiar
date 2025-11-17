
import React from 'react';

type IconProps = {
  className?: string;
};

export const IconMic: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 14a2 2 0 0 1-2-2V6a2 2 0 0 1 4 0v6a2 2 0 0 1-2 2zm-2-6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V8z"/>
    <path d="M19 11a1 1 0 0 1 1 1v1a7 7 0 0 1-14 0v-1a1 1 0 0 1 2 0v1a5 5 0 0 0 10 0v-1a1 1 0 0 1 1-1z"/>
  </svg>
);

export const IconStop: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8v8H8V8h8m2-2H6v12h12V6z"/>
  </svg>
);

export const IconLoader: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a1 1 0 0 1 1 1v3a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1zm0 15a1 1 0 0 1 1 1v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 1-1zm8.66-11.66a1 1 0 0 1 .34 1l-1.73 3a1 1 0 1 1-1.73-1l1.73-3a1 1 0 0 1 1.39 0zM4.34 15.66a1 1 0 0 1 .34 1l-1.73 3a1 1 0 1 1-1.73-1l1.73-3a1 1 0 0 1 1.39 0zm15.32 0a1 1 0 0 1-1.39 0l-1.73-3a1 1 0 0 1 1.73-1l1.73 3a1 1 0 0 1-.34 1zM6.07 5.34a1 1 0 0 1-1.39 0l-1.73-3a1 1 0 1 1 1.73-1l1.73 3a1 1 0 0 1-.34 1z"/>
  </svg>
);

export const IconUser: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
);

export const IconNexus: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 12c0 .28-.03.55-.08.81l-3.32-3.32c.11-.62.11-1.29 0-1.9L20.42 4.3c.05.26.08.53.08.81 0 1.28-.48 2.45-1.28 3.33l-3.33 3.33c.8.8 1.97 1.28 3.28 1.28zM12 3.5c-.28 0-.55.03-.81.08l3.32 3.32c.62.11 1.29.11 1.9 0L13.11 3.58C12.85 3.53 12.43 3.5 12 3.5zm-3.33 4.75L5.34 4.92C4.46 5.72 4 6.89 4 8.16c0 .28.03.55.08.81l3.32 3.32c-.11.62-.11 1.29 0 1.9L4.08 17.5c-.05-.26-.08-.53-.08-.81 0-1.28.48-2.45 1.28-3.33l3.33-3.33zM12 20.5c.28 0 .55-.03.81-.08l-3.32-3.32c-.62-.11-1.29-.11-1.9 0l3.32 3.32c.26.05.68.08.81.08z"/>
    </svg>
);

export const IconSystem: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 7h-2v2h2V7zm0 4h-2v6h2v-6zm4.99-1.99L17 10.17C17 11.17 16.17 12 15.17 12H9.83c-1 0-1.83-.83-1.83-1.83L8 9.01c-1.17.5-2 1.66-2 3c0 1.83 1.49 3.31 3.33 3.31S12.67 17 12.67 17H12v-2h-.67c-1.29 0-2.33-1.04-2.33-2.33s1.04-2.33 2.33-2.33h.01c.01 0 .01 0 .02 0h2.64c1.29 0 2.33 1.04 2.33 2.33 0 .79-.38 1.48-1 1.9l.01.01H15v2h.67C17.51 17 19 15.51 19 13.67c0-1.34-1-2.5-2.24-2.82z"/>
    </svg>
);
