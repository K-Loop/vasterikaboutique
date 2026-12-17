export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ThreadsIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.25 12c0 4.5-3.1 7.5-7.25 7.5-4.3 0-7.5-3.2-7.5-7.5S7.7 4.5 12 4.5c3.2 0 5.7 1.6 6.7 4.2" />
      <path d="M14.7 12.2c0 1.7-1.1 2.9-2.7 2.9-1.5 0-2.5-1-2.5-2.4 0-1.5 1.1-2.5 2.7-2.5 1.1 0 2 .5 2.5 1.3v-1.8c0-1.5-.9-2.4-2.5-2.4-1.2 0-2.2.5-2.8 1.3" />
      <path d="M14.7 10.6v3.1c0 1.1.6 1.8 1.5 1.8 1.3 0 2.3-1.4 2.3-3.5" />
    </svg>
  );
}
