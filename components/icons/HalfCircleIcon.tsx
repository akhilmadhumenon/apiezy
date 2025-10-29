import React from 'react';

export const HalfCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 21a9 9 0 110-18 9 9 0 010 18z"
    />
    <path
      fill="currentColor"
      d="M12 3a9 9 0 00-9 9 9 9 0 009 9V3z"
    />
  </svg>
);