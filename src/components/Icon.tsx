import {
  Flame,
  Snowflake,
  Volume2,
  Wind,
  Award,
  Users,
  Settings2,
  PackageCheck,
  Thermometer,
  BadgeCheck,
  ShieldCheck,
  type LucideProps,
} from 'lucide-react'
import type { ComponentType } from 'react'

const map: Record<string, ComponentType<LucideProps>> = {
  flame: Flame,
  snowflake: Snowflake,
  'audio-waveform': Volume2,
  'volume-2': Volume2,
  wind: Wind,
  award: Award,
  users: Users,
  'settings-2': Settings2,
  'package-check': PackageCheck,
  thermometer: Thermometer,
  'badge-check': BadgeCheck,
  'shield-check': ShieldCheck,
}

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = map[name] ?? Flame
  return <Cmp {...props} />
}
