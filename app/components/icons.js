function BaseIcon({ className = "", children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Stroke({ d }) {
  return (
    <path
      d={d}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function ArrowIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M5 12h14" />
      <Stroke d="m13 6 6 6-6 6" />
    </BaseIcon>
  );
}

export function HomeIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M3 11.5 12 4l9 7.5" />
      <Stroke d="M6.5 10.5V20h11V10.5" />
      <Stroke d="M10 20v-5h4v5" />
    </BaseIcon>
  );
}

export function BookIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z" />
      <Stroke d="M4 6h13" />
      <Stroke d="M8 7.5h7" />
    </BaseIcon>
  );
}

export function BoardIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M4 5h16v12H4z" />
      <Stroke d="M7 9h4" />
      <Stroke d="M13 9h4" />
      <Stroke d="M7 13h10" />
      <Stroke d="M8 21h8" />
      <Stroke d="M12 17v4" />
    </BaseIcon>
  );
}

export function BikeIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M5.5 16.5a2.5 2.5 0 1 0 0 .1" />
      <Stroke d="M18.5 16.5a2.5 2.5 0 1 0 0 .1" />
      <Stroke d="m8 16 3.5-5h3l2.5 5" />
      <Stroke d="M10 11h-2" />
      <Stroke d="M12.5 7h2.5" />
    </BaseIcon>
  );
}

export function CarIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M4 15.5h16l-1-4-2-2H7l-2 2-1 4Z" />
      <Stroke d="M7 15.5a1.5 1.5 0 1 0 0 .1" />
      <Stroke d="M17 15.5a1.5 1.5 0 1 0 0 .1" />
      <Stroke d="M4 15.5v2" />
      <Stroke d="M20 15.5v2" />
    </BaseIcon>
  );
}

export function TruckIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M3 8h11v8H3z" />
      <Stroke d="M14 11h4l3 3v2h-7" />
      <Stroke d="M7 18a1.7 1.7 0 1 0 0 .1" />
      <Stroke d="M18 18a1.7 1.7 0 1 0 0 .1" />
    </BaseIcon>
  );
}

export function BusIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M6 4h12a2 2 0 0 1 2 2v9H4V6a2 2 0 0 1 2-2Z" />
      <Stroke d="M7 8h4" />
      <Stroke d="M13 8h4" />
      <Stroke d="M7 15v3" />
      <Stroke d="M17 15v3" />
      <Stroke d="M8 20h8" />
    </BaseIcon>
  );
}

export function CheckIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="m5 12 4 4 10-10" />
    </BaseIcon>
  );
}

export function ClockIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
      <Stroke d="M12 7v5l3 2" />
    </BaseIcon>
  );
}

export function UsersIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M16.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <Stroke d="M7.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
      <Stroke d="M2.8 20a5 5 0 0 1 9.4 0" />
      <Stroke d="M13.2 20a4 4 0 0 1 7.5 0" />
    </BaseIcon>
  );
}

export function GaugeIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M4 15a8 8 0 0 1 16 0" />
      <Stroke d="m12 12 4-2" />
      <Stroke d="M5 19h14" />
    </BaseIcon>
  );
}

export function ChartIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M4 19h16" />
      <Stroke d="M7 16V9" />
      <Stroke d="M12 16V6" />
      <Stroke d="M17 16v-4" />
    </BaseIcon>
  );
}

export function SparkIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" />
      <Stroke d="m5 17 1 2.5L8.5 21 6 22l-1-2.5L2.5 18 5 17Z" />
    </BaseIcon>
  );
}

export function ShieldIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M12 3 5 6v5c0 4.5 2.9 7.7 7 10 4.1-2.3 7-5.5 7-10V6l-7-3Z" />
      <Stroke d="m9 12 2 2 4-4" />
    </BaseIcon>
  );
}

export function SignIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M8 3h8l2 3-2 3H8l-2-3 2-3Z" />
      <Stroke d="M12 9v12" />
      <Stroke d="M9 21h6" />
    </BaseIcon>
  );
}

export function LightIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M12 4a5 5 0 0 1 5 5c0 2-1 3.4-2.2 4.8-.7.8-1.1 1.8-1.1 2.8h-3.4c0-1-.4-2-1.1-2.8C8 12.4 7 11 7 9a5 5 0 0 1 5-5Z" />
      <Stroke d="M9.5 19h5" />
      <Stroke d="M10.5 21h3" />
    </BaseIcon>
  );
}

export function ToolIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M15.5 5a3 3 0 0 0 3.7 3.8l-7.4 7.4a2 2 0 1 1-2.8-2.8l7.4-7.4A3 3 0 0 0 15.5 5Z" />
      <Stroke d="m6 18 2 2" />
    </BaseIcon>
  );
}

export function LawIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M12 4v16" />
      <Stroke d="M6 8h12" />
      <Stroke d="m7 8-2.5 4h5L7 8Z" />
      <Stroke d="m17 8-2.5 4h5L17 8Z" />
      <Stroke d="M9 20h6" />
    </BaseIcon>
  );
}

export function ParkingIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M6 4h6a4 4 0 0 1 0 8H6V4Z" />
      <Stroke d="M6 20V4" />
    </BaseIcon>
  );
}

export function RotateIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M4 12a8 8 0 0 1 14-5" />
      <Stroke d="M18 4v4h-4" />
      <Stroke d="M20 12a8 8 0 0 1-14 5" />
      <Stroke d="M6 20v-4h4" />
    </BaseIcon>
  );
}

export function LogoutIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
      <Stroke d="M13 8l4 4-4 4" />
      <Stroke d="M7 12h10" />
    </BaseIcon>
  );
}

export function UserIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <Stroke d="M4 20a8 8 0 0 1 16 0" />
    </BaseIcon>
  );
}

export function SunIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <Stroke d="M12 2v2" />
      <Stroke d="M12 20v2" />
      <Stroke d="m4.9 4.9 1.4 1.4" />
      <Stroke d="m17.7 17.7 1.4 1.4" />
      <Stroke d="M2 12h2" />
      <Stroke d="M20 12h2" />
      <Stroke d="m4.9 19.1 1.4-1.4" />
      <Stroke d="m17.7 6.3 1.4-1.4" />
    </BaseIcon>
  );
}

export function MoonIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M19.2 14.8A8 8 0 1 1 9.2 4.8a6 6 0 1 0 10 10Z" />
    </BaseIcon>
  );
}

export function SettingsIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M12 15.3a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6Z" />
      <Stroke d="M19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.5 1a7.2 7.2 0 0 0-1.8-1.1l-.4-2.7h-4l-.4 2.7a7.2 7.2 0 0 0-1.8 1.1l-2.5-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .3 0 .7.1 1l-2 1.6 2 3.4 2.5-1c.5.5 1.1.8 1.8 1.1l.4 2.7h4l.4-2.7c.7-.3 1.3-.6 1.8-1.1l2.5 1 2-3.4-2-1.6c.1-.3.1-.7.1-1Z" />
    </BaseIcon>
  );
}

export function MailIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M4 6h16v12H4z" />
      <Stroke d="m4 8 8 6 8-6" />
    </BaseIcon>
  );
}

export function PhoneIcon({ className = "" }) {
  return (
    <BaseIcon className={className}>
      <Stroke d="M7 4h3l1 4-2 1.8c.8 1.8 2.3 3.4 4.2 4.2L15 12l4 1v3c0 1.1-.9 2-2 2A13 13 0 0 1 4 7c0-1.1.9-2 2-2Z" />
    </BaseIcon>
  );
}

const iconMap = {
  a1: BikeIcon,
  b1: CarIcon,
  c1: TruckIcon,
  d1: BusIcon,
  bike: BikeIcon,
  car: CarIcon,
  truck: TruckIcon,
  bus: BusIcon,
  home: HomeIcon,
  book: BookIcon,
  board: BoardIcon,
  check: CheckIcon,
  clock: ClockIcon,
  users: UsersIcon,
  gauge: GaugeIcon,
  chart: ChartIcon,
  spark: SparkIcon,
  shield: ShieldIcon,
  sign: SignIcon,
  light: LightIcon,
  tool: ToolIcon,
  law: LawIcon,
  parking: ParkingIcon,
  rotate: RotateIcon,
  logout: LogoutIcon,
  arrow: ArrowIcon,
  user: UserIcon,
  sun: SunIcon,
  moon: MoonIcon,
  settings: SettingsIcon,
  mail: MailIcon,
  phone: PhoneIcon,
};

export function AppIcon({ name, className = "" }) {
  const Icon = iconMap[name] || SparkIcon;
  return <Icon className={className} />;
}
