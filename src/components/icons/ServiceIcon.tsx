type IconName =
  | "sprout"
  | "droplet"
  | "layout"
  | "wrench"
  | "building"
  | "wheat"
  | "layers"
  | "branch"
  | "gift";

export function ServiceIcon({
  name,
  className = "h-8 w-8",
}: {
  name: IconName;
  className?: string;
}) {
  const props = {
    className: `${className} text-leaf`,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "sprout":
      return (
        <svg {...props}>
          <path d="M12 22V12M12 12C12 12 8 10 6 6C10 8 12 12 12 12ZM12 12C12 12 16 10 18 6C14 8 12 12 12 12Z" />
          <path d="M12 22C12 18 8 14 4 14" />
          <path d="M12 22C12 18 16 14 20 14" />
        </svg>
      );
    case "droplet":
      return (
        <svg {...props}>
          <path d="M12 2.69l5.66 5.66a8 8 0 11-11.32 0L12 2.69z" />
        </svg>
      );
    case "layout":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...props}>
          <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case "building":
      return (
        <svg {...props}>
          <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3" />
          <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
        </svg>
      );
    case "wheat":
      return (
        <svg {...props}>
          <path d="M2 22l10-10M12 12l10-10M7 17l3-3M14 10l3-3M17 7l3-3" />
          <path d="M12 22s0-8 0-10a4 4 0 018 0c0 2 0 10 0 10" />
        </svg>
      );
    case "layers":
      return (
        <svg {...props}>
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      );
    case "branch":
      return (
        <svg {...props}>
          <path d="M6 3v12M18 3v6M6 9c0 4 4 6 6 6s6-2 6-6" />
          <circle cx="6" cy="3" r="2" />
          <circle cx="18" cy="3" r="2" />
        </svg>
      );
    case "gift":
      return (
        <svg {...props}>
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M12 8v13M12 8c-2-3-6-3-6 0s4 0 6 0 6 0 6 0-4-3-6 0z" />
          <rect x="3" y="12" width="18" height="9" rx="1" />
        </svg>
      );
    default:
      return null;
  }
}

export function LeafOrnament({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M48 4c-8 0-14 6-16 12 2-4 8-8 16-8s14 4 16 8c-2-6-8-12-16-12z" />
      <ellipse cx="48" cy="20" rx="4" ry="2" opacity="0.5" />
    </svg>
  );
}
