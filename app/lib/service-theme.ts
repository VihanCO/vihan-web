// app/lib/service-theme.ts
export interface ServiceColorClasses {
  bg: string
  text: string
  glow: string
  hoverGlow: string
  border: string
  badge: string
}

const SERVICE_COLOR_MAP: Record<string, ServiceColorClasses> = {
  blue: {
    bg: 'bg-blue-500',
    text: 'text-blue-500',
    glow: 'group-hover:shadow-blue-500/20',
    hoverGlow: 'hover:shadow-blue-500/15',
    border: 'hover:border-blue-500/40',
    badge: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  },
  emerald: {
    bg: 'bg-emerald-500',
    text: 'text-emerald-500',
    glow: 'group-hover:shadow-emerald-500/20',
    hoverGlow: 'hover:shadow-emerald-500/15',
    border: 'hover:border-emerald-500/40',
    badge: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  },
  purple: {
    bg: 'bg-purple-500',
    text: 'text-purple-500',
    glow: 'group-hover:shadow-purple-500/20',
    hoverGlow: 'hover:shadow-purple-500/15',
    border: 'hover:border-purple-500/40',
    badge: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  },
  amber: {
    bg: 'bg-amber-500',
    text: 'text-amber-500',
    glow: 'group-hover:shadow-amber-500/20',
    hoverGlow: 'hover:shadow-amber-500/15',
    border: 'hover:border-amber-500/40',
    badge: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  },
}

export function getServiceColorClasses(color: string): ServiceColorClasses {
  return SERVICE_COLOR_MAP[color] ?? SERVICE_COLOR_MAP.amber!
}
