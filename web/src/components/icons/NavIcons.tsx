type IconProps = { className?: string };

const base = "h-4 w-4 shrink-0";

export function IconScamMode({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function IconDigitalArrest({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4v18" />
      <path d="M19 21V11l-6-3" />
      <path d="M9 9v.01" />
      <path d="M9 12v.01" />
      <path d="M9 15v.01" />
      <path d="M9 18v.01" />
    </svg>
  );
}

export function IconCheckNow({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconMobileApps({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <circle cx="12" cy="18" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconAndroid({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.6 9.5 19 7.8a.4.4 0 0 0-.1-.5l-.1-.1a.4.4 0 0 0-.5.1l-1.4 1.7a7.2 7.2 0 0 0-3.4-.8 7.2 7.2 0 0 0-3.4.8L8.7 7.3a.4.4 0 0 0-.5-.1l-.1.1a.4.4 0 0 0-.1.5l1.4 1.7A6.8 6.8 0 0 0 5 14.5v3.2a1.3 1.3 0 0 0 1.3 1.3h1.4v-5.4a1.3 1.3 0 1 1 2.6 0v5.4h2.4v-5.4a1.3 1.3 0 1 1 2.6 0v5.4h1.4A1.3 1.3 0 0 0 19 17.7v-3.2a6.8 6.8 0 0 0-1.4-5zM8.5 6.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
    </svg>
  );
}

export function IconApple({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.7 13.3c-.1-2.1 1.7-3.1 1.8-3.2-1-.1-2-.6-2.6-1.5-.6-.9-.7-2-.5-3.1-1 .6-2.2.9-3.4.9-1.2 0-2.4-.3-3.4-.9.2 1.1.1 2.2-.5 3.1-.6.9-1.6 1.4-2.6 1.5.1.1 1.9 1.1 1.8 3.2 0 2.5-2.2 4.9-2.2 4.9s1.8.7 3.1.4c.7-.2 1.2-.4 2-.4.8 0 1.3.2 2 .4 1.3.3 3.1-.4 3.1-.4s-2.2-2.4-2.2-4.9zm-2.5-9.8c.6-.7 1-1.7.9-2.7-1 .1-2.1.6-2.8 1.3-.6.7-1.1 1.7-1 2.7 1.1.1 2.2-.6 2.9-1.3z" />
    </svg>
  );
}

export function IconTrending({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

export function IconTools({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

export function IconFaq({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function IconAbout({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

export function IconContact({ className = base }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export type NavIconId =
  | "mobile-apps"
  | "trending"
  | "tools"
  | "faq"
  | "about"
  | "contact"
  | "scam-mode"
  | "digital-arrest"
  | "check-now";

export function NavIcon({ id, className = base }: { id: NavIconId; className?: string }) {
  switch (id) {
    case "mobile-apps":
      return <IconMobileApps className={className} />;
    case "trending":
      return <IconTrending className={className} />;
    case "tools":
      return <IconTools className={className} />;
    case "faq":
      return <IconFaq className={className} />;
    case "about":
      return <IconAbout className={className} />;
    case "contact":
      return <IconContact className={className} />;
    case "scam-mode":
      return <IconScamMode className={className} />;
    case "digital-arrest":
      return <IconDigitalArrest className={className} />;
    case "check-now":
      return <IconCheckNow className={className} />;
  }
}
