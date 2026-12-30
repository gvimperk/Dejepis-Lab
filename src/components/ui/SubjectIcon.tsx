import {
  Atom,
  BookOpen,
  Calculator,
  Castle,
  Code2,
  Cog,
  Compass,
  Crown,
  Dna,
  FlaskConical,
  Globe,
  Landmark,
  Library,
  Music,
  Newspaper,
  Palette,
  ScrollText,
} from "lucide-react";
import type { SubjectIconName } from "../../types/textbook";

interface SubjectIconProps {
  name: SubjectIconName;
  className?: string;
}

const ICONS = {
  "book-open": BookOpen,
  landmark: Landmark,
  crown: Crown,
  castle: Castle,
  compass: Compass,
  cog: Cog,
  library: Library,
  globe: Globe,
  newspaper: Newspaper,
  scroll: ScrollText,
  atom: Atom,
  dna: Dna,
  code: Code2,
  calculator: Calculator,
  palette: Palette,
  music: Music,
  flask: FlaskConical,
} as const;

export function SubjectIcon({ name, className = "h-6 w-6" }: SubjectIconProps) {
  const Icon = ICONS[name] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
