export function BrandMark({ className = "w-10 h-10" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#FCF8F7" stroke="#B55E79" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="#F4D9DE" fillOpacity="0.45" />
      <path
        d="M21 20v24M21 32l12-12M26 27l9 17"
        stroke="#B55E79"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 20l6.5 11L49 20M42.5 31v13"
        stroke="#2E2326"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
