// The Utkarsh sunrise logo, drawn as SVG so its colour can change with CSS.

// Just the sunrise lines (takes its colour from the parent text colour).
export function SunriseIcon({ size = 24, strokeWidth = 22, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M140 355A120 120 0 0 1 380 355" />
      <path d="M48 355H472" />
      <path d="M155 423H365" />
      <path d="M260 85V190" />
      <path d="M52 148L143 238" />
      <path d="M466 148L378 238" />
      <path d="M172 164L192 207" />
      <path d="M334 158L317 203" />
      <path d="M40 274L107 299" />
      <path d="M472 259L411 288" />
    </svg>
  );
}

// The logo inside a gradient tile - used in the header of every screen.
function LogoMark({ size = 38 }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size }}>
      <SunriseIcon size={Math.round(size * 0.66)} strokeWidth={26} />
    </span>
  );
}

export default LogoMark;