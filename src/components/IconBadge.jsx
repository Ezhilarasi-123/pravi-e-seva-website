import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  ClipboardList,
  Compass,
  CreditCard,
  Fingerprint,
  GraduationCap,
  Laptop,
  LifeBuoy,
  Lightbulb,
  ListChecks,
  MapPinHouse,
  MonitorPlay,
  Smile,
  Sparkles,
  Users,
  UtensilsCrossed,
  Vote,
} from 'lucide-react';

const ICON_MAP = {
  Fingerprint,
  CreditCard,
  BookOpenCheck,
  Vote,
  Award,
  ClipboardList,
  MapPinHouse,
  Lightbulb,
  UtensilsCrossed,
  Sparkles,
  ListChecks,
  MonitorPlay,
  LifeBuoy,
  Laptop,
  Smile,
  Compass,
  GraduationCap,
  BriefcaseBusiness,
  Users,
};

export function DynamicIcon({ name, className = 'h-6 w-6' }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent className={className} aria-hidden="true" />;
}

