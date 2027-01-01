import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
  className: className ?? 'text-[#D91A2A] shrink-0',
});

/** Stacked server rack icon (IT Services & Network Infrastructure) */
export const ServerRackIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="3" width="18" height="5" />
    <rect x="3" y="9.5" width="18" height="5" />
    <rect x="3" y="16" width="18" height="5" />
    <line x1="6.5" y1="5.5" x2="6.5" y2="5.51" strokeWidth="2.2" />
    <line x1="6.5" y1="12" x2="6.5" y2="12.01" strokeWidth="2.2" />
    <line x1="6.5" y1="18.5" x2="6.5" y2="18.51" strokeWidth="2.2" />
    <line x1="11" y1="5.5" x2="17.5" y2="5.5" />
    <line x1="11" y1="12" x2="17.5" y2="12" />
    <line x1="11" y1="18.5" x2="17.5" y2="18.5" />
  </svg>
);

/** Code monitor icon (Full-Stack Web & App Development) */
export const CodeMonitorIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="2.5" y="3.5" width="19" height="13" />
    <line x1="8" y1="20.5" x2="16" y2="20.5" />
    <line x1="12" y1="16.5" x2="12" y2="20.5" />
    <polyline points="8.5 8 6.2 10 8.5 12" />
    <polyline points="15.5 8 17.8 10 15.5 12" />
    <line x1="13" y1="7.5" x2="11" y2="12.5" />
  </svg>
);

/** Desktop PC + Tower icon (Computer Hardware & Equipment Supply) */
export const DesktopTowerIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="2.5" y="4.5" width="12.5" height="9.5" />
    <line x1="8.75" y1="14" x2="8.75" y2="18" />
    <line x1="5.5" y1="18" x2="12" y2="18" />
    <rect x="17" y="4.5" width="4.5" height="15" />
    <line x1="19.25" y1="8" x2="19.25" y2="8.01" strokeWidth="2" />
    <line x1="18.5" y1="15.5" x2="20" y2="15.5" />
  </svg>
);

/** Wall-mounted bullet CCTV camera icon (Surveillance Systems Installation) */
export const BulletCctvIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg {...baseProps(size, className)}>
    <line x1="2.5" y1="7.5" x2="2.5" y2="16.5" />
    <polyline points="2.5 13 6.5 13 8.5 10.5" />
    <polygon points="6.5 7 18.5 4.5 20.5 11.5 8.5 14" />
    <line x1="19.5" y1="8" x2="21.5" y2="7.5" />
    <line x1="15.5" y1="5.2" x2="17.5" y2="12.1" />
  </svg>
);

/** Enterprise security / accountability shield icon */
export const ShieldIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 2.5L4.5 5.5V11.5C4.5 16.2 7.7 19.9 12 21.5C16.3 19.9 19.5 16.2 19.5 11.5V5.5L12 2.5Z" />
    <polyline points="8.75 12 11 14.25 15.5 9.5" />
  </svg>
);

/** Precision / engineering target icon */
export const PrecisionGridIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3.5" y="3.5" width="7" height="7" />
    <rect x="13.5" y="3.5" width="7" height="7" />
    <rect x="3.5" y="13.5" width="7" height="7" />
    <rect x="13.5" y="13.5" width="7" height="7" />
  </svg>
);

/** Map pin icon */
export const MapPinIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 21C12 21 18.5 14.9 18.5 9.75C18.5 6.16 15.59 3.25 12 3.25C8.41 3.25 5.5 6.16 5.5 9.75C5.5 14.9 12 21 12 21Z" />
    <circle cx="12" cy="9.75" r="2.25" />
  </svg>
);

/** Phone handset icon */
export const PhoneIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5.5 3.5H9L10.5 8L8.25 9.5C9.4 11.8 11.2 13.6 13.5 14.75L15 12.5L19.5 14V17.5C19.5 19.1 18.2 20.5 16.5 20.5C9.6 20.1 3.9 14.4 3.5 7.5C3.5 5.8 4.4 4.1 5.5 3.5Z" />
  </svg>
);

/** Globe / web icon */
export const GlobeIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="8.75" />
    <ellipse cx="12" cy="12" rx="4" ry="8.75" />
    <line x1="3.5" y1="9.25" x2="20.5" y2="9.25" />
    <line x1="3.5" y1="14.75" x2="20.5" y2="14.75" />
  </svg>
);

/** Envelope / email icon */
export const EnvelopeIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="5" width="18" height="14" />
    <polyline points="3.5 5.5 12 12.5 20.5 5.5" />
  </svg>
);

/** Checkmark icon */
export const CheckIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3.5" y="3.5" width="17" height="17" />
    <polyline points="7.75 12.25 10.75 15.25 16.25 9.25" />
  </svg>
);

/** Menu hamburger icon */
export const MenuIcon: React.FC<IconProps> = ({ className, size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <line x1="3.5" y1="6.5" x2="20.5" y2="6.5" />
    <line x1="3.5" y1="12" x2="20.5" y2="12" />
    <line x1="3.5" y1="17.5" x2="20.5" y2="17.5" />
  </svg>
);

/** Close X icon */
export const CloseIcon: React.FC<IconProps> = ({ className, size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <line x1="5" y1="5" x2="19" y2="19" />
    <line x1="19" y1="5" x2="5" y2="19" />
  </svg>
);

/** Directional arrow (automatically mirrors in RTL via logical class) */
export const ArrowForwardIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg {...baseProps(size, className)}>
    <line x1="4" y1="12" x2="19" y2="12" />
    <polyline points="13.5 6.5 19 12 13.5 17.5" />
  </svg>
);

/** Server rack with proactive monitoring pulse waveform */
export const ServerPulseIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="3" width="18" height="6" />
    <line x1="6.5" y1="6" x2="6.5" y2="6.01" strokeWidth="2.2" />
    <line x1="11" y1="6" x2="17.5" y2="6" />
    <rect x="3" y="11" width="18" height="10" />
    <polyline points="5.5 16 8.5 16 10.2 13.2 12.6 18.8 14.5 16 18.5 16" />
  </svg>
);

/** Desktop monitor with geometric security shield (Secure Remote Support) */
export const MonitorShieldIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="2.5" y="3.5" width="19" height="13" />
    <line x1="8" y1="20.5" x2="16" y2="20.5" />
    <line x1="12" y1="16.5" x2="12" y2="20.5" />
    <path d="M12 6.2L8.75 7.5V10.1C8.75 12 10.1 13.5 12 14.2C13.9 13.5 15.25 12 15.25 10.1V7.5L12 6.2Z" />
  </svg>
);

/** Location pin paired with geometric engineering wrench (On-Site Service in Baghdad) */
export const LocationWrenchIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M9.5 20.5C9.5 20.5 15.2 15 15.2 10.25C15.2 7.1 12.65 4.5 9.5 4.5C6.35 4.5 3.8 7.1 3.8 10.25C3.8 15 9.5 20.5 9.5 20.5Z" />
    <circle cx="9.5" cy="10.25" r="2" />
    <path d="M19.8 6.8L17.9 8.7L16.3 7.1L18.2 5.2C17.1 5 15.9 5.4 15.2 6.3C14.7 7 14.6 7.9 14.9 8.8L12.5 11.2" />
    <line x1="16.8" y1="12.6" x2="20.5" y2="16.3" />
    <line x1="18.8" y1="18" x2="20.5" y2="16.3" />
  </svg>
);

/** Geometric lock-shield icon (Controlled Remote Access Trust Strip) */
export const LockShieldIcon: React.FC<IconProps> = ({ className, size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 2.5L4.5 5.5V11.5C4.5 16.2 7.7 19.9 12 21.5C16.3 19.9 19.5 16.2 19.5 11.5V5.5L12 2.5Z" />
    <rect x="9.25" y="11" width="5.5" height="4.5" />
    <path d="M10.25 11V9.5C10.25 8.53 11.03 7.75 12 7.75C12.97 7.75 13.75 8.53 13.75 9.5V11" />
  </svg>
);


