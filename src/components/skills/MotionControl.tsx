interface MotionControlProps {
  paused: boolean;
  disabled: boolean;
  onToggle: () => void;
}

export function MotionControl({
  paused,
  disabled,
  onToggle,
}: MotionControlProps) {
  return (
    <button
      type="button"
      className="skill-motion-control"
      aria-pressed={paused}
      disabled={disabled}
      onClick={onToggle}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5.5 3.5v9m5-9v9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      Pause motion
    </button>
  );
}
