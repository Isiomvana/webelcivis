import React from 'react';

interface ElcivisLogoProps {
  className?: string;
  inverted?: boolean;
}

/**
 * ELCIVIS brand icon:
 * - Open book outline in #183F43 (or #FBF8F3 when inverted for dark surfaces)
 * - Two curved inner page lines in #6FA995
 * - Vertical central stem in #6FA995
 * - Solid circle in #CF816A centered above the book spine
 * - Small gentle gold arch (#E5B973) above the circle
 */
export const ElcivisLogo: React.FC<ElcivisLogoProps> = ({
  className = 'w-11 h-11',
  inverted = false,
}) => {
  const bookColor = inverted ? '#FBF8F3' : '#183F43';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Gentle gold arch above the circle */}
      <path
        d="M23 14.5C27.4 10.2 36.6 10.2 41 14.5"
        stroke="#E5B973"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Solid terracotta circle representing the central child */}
      <circle cx="32" cy="22.5" r="5" fill="#CF816A" />
      {/* Vertical central stem in sage green */}
      <path
        d="M32 31.5V51.5"
        stroke="#6FA995"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Two curved inner page lines in sage green */}
      <path
        d="M15.5 37.2C20.8 35.6 26.2 37.2 29.6 40.8"
        stroke="#6FA995"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M48.5 37.2C43.2 35.6 37.8 37.2 34.4 40.8"
        stroke="#6FA995"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Open book outline */}
      <path
        d="M10 31.5C17.8 29 25.8 31 32 36.5C38.2 31 46.2 29 54 31.5V48.5C46.2 46 38.2 47.6 32 52.5C25.8 47.6 17.8 46 10 48.5V31.5Z"
        stroke={bookColor}
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export type PhilosophyMotifId =
  | 'open-pages'
  | 'caring-embrace'
  | 'central-child'
  | 'upward-pathway';

export const PhilosophyMotif: React.FC<{
  id: PhilosophyMotifId;
  className?: string;
}> = ({ id, className = 'w-11 h-11' }) => {
  switch (id) {
    case 'open-pages':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 14C14 12.2 19.6 13.8 24 18C28.4 13.8 34 12.2 40 14V34C34 32.2 28.4 33.4 24 37.5C19.6 33.4 14 32.2 8 34V14Z"
            stroke="#183F43"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 18V37"
            stroke="#6FA995"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13 21.5C16.5 20.6 19.8 21.4 22 23.5"
            stroke="#6FA995"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M35 21.5C31.5 20.6 28.2 21.4 26 23.5"
            stroke="#CF816A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'caring-embrace':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 26C11 33.5 16.8 39 24 39C31.2 39 37 33.5 37 26"
            stroke="#183F43"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M15.5 22.5C15.5 28 19.3 32.5 24 32.5C28.7 32.5 32.5 28 32.5 22.5"
            stroke="#6FA995"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="18.5" r="4.5" fill="#CF816A" />
          <path
            d="M18.5 11.5C21.5 8.8 26.5 8.8 29.5 11.5"
            stroke="#E5B973"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'central-child':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="17.5" r="5" fill="#CF816A" />
          <path
            d="M24 25.5V38"
            stroke="#6FA995"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M14 29C17.2 26.2 20.8 25.5 24 27.5C27.2 25.5 30.8 26.2 34 29"
            stroke="#183F43"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="24"
            cy="24"
            r="16"
            stroke="#183F43"
            strokeOpacity="0.22"
            strokeWidth="1.8"
            strokeDasharray="3 4"
          />
        </svg>
      );
    case 'upward-pathway':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 36C16.5 34.5 19.5 29.5 23.5 25.5C27.5 21.5 31 19.5 36.5 15"
            stroke="#6FA995"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M30.5 14.5H37V21"
            stroke="#183F43"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="35" r="2.8" fill="#183F43" />
          <circle cx="23.5" cy="25.5" r="3.2" fill="#CF816A" />
          <path
            d="M27.5 10.5C30.5 8.5 34.5 8.5 37.5 10.5"
            stroke="#E5B973"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
