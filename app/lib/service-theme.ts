// app/lib/service-theme.ts
export interface ServiceColorClasses {
  bg: string
  text: string
  glow: string
  hoverGlow: string
  border: string
  badge: string
  glazeCard: string
  glazeIcon: string
  glazeRadial: string
}

const SERVICE_COLOR_MAP: Record<string, ServiceColorClasses> = {
  blue: {
    bg: 'bg-blue-500',
    text: 'text-blue-500',
    glow: 'group-hover:shadow-blue-500/20',
    hoverGlow: 'hover:shadow-blue-500/15',
    border: 'hover:border-blue-500/45',
    badge: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    glazeCard:
      'from-blue-500/[0.06] via-card/85 to-cyan-500/[0.08] dark:from-blue-500/[0.12] dark:via-card/65 dark:to-cyan-500/[0.12] border-blue-500/20 hover:border-blue-500/45',
    glazeIcon:
      'bg-blue-500/12 text-blue-600 dark:text-blue-400 border-blue-500/25 group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-blue-500/30',
    glazeRadial: 'bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,transparent_70%)]',
  },
  emerald: {
    bg: 'bg-emerald-500',
    text: 'text-emerald-500',
    glow: 'group-hover:shadow-emerald-500/20',
    hoverGlow: 'hover:shadow-emerald-500/15',
    border: 'hover:border-emerald-500/45',
    badge: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    glazeCard:
      'from-emerald-500/[0.06] via-card/85 to-teal-500/[0.08] dark:from-emerald-500/[0.12] dark:via-card/65 dark:to-teal-500/[0.12] border-emerald-500/20 hover:border-emerald-500/45',
    glazeIcon:
      'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-emerald-500/30',
    glazeRadial: 'bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,transparent_70%)]',
  },
  purple: {
    bg: 'bg-purple-500',
    text: 'text-purple-500',
    glow: 'group-hover:shadow-purple-500/20',
    hoverGlow: 'hover:shadow-purple-500/15',
    border: 'hover:border-purple-500/45',
    badge: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    glazeCard:
      'from-purple-500/[0.06] via-card/85 to-indigo-500/[0.08] dark:from-purple-500/[0.12] dark:via-card/65 dark:to-indigo-500/[0.12] border-purple-500/20 hover:border-purple-500/45',
    glazeIcon:
      'bg-purple-500/12 text-purple-600 dark:text-purple-400 border-purple-500/25 group-hover:bg-purple-500 group-hover:text-white group-hover:shadow-purple-500/30',
    glazeRadial: 'bg-[radial-gradient(circle,rgba(168,85,247,0.18)_0%,transparent_70%)]',
  },
  amber: {
    bg: 'bg-amber-500',
    text: 'text-amber-500',
    glow: 'group-hover:shadow-amber-500/20',
    hoverGlow: 'hover:shadow-amber-500/15',
    border: 'hover:border-amber-500/45',
    badge: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    glazeCard:
      'from-amber-500/[0.06] via-card/85 to-orange-500/[0.08] dark:from-amber-500/[0.12] dark:via-card/65 dark:to-orange-500/[0.12] border-amber-500/20 hover:border-amber-500/45',
    glazeIcon:
      'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25 group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-amber-500/30',
    glazeRadial: 'bg-[radial-gradient(circle,rgba(245,158,11,0.18)_0%,transparent_70%)]',
  },
  cyan: {
    bg: 'bg-cyan-500',
    text: 'text-cyan-500',
    glow: 'group-hover:shadow-cyan-500/20',
    hoverGlow: 'hover:shadow-cyan-500/15',
    border: 'hover:border-cyan-500/45',
    badge: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    glazeCard:
      'from-cyan-500/[0.06] via-card/85 to-teal-500/[0.08] dark:from-cyan-500/[0.12] dark:via-card/65 dark:to-teal-500/[0.12] border-cyan-500/20 hover:border-cyan-500/45',
    glazeIcon:
      'bg-cyan-500/12 text-cyan-600 dark:text-cyan-400 border-cyan-500/25 group-hover:bg-cyan-500 group-hover:text-white group-hover:shadow-cyan-500/30',
    glazeRadial: 'bg-[radial-gradient(circle,rgba(6,182,212,0.18)_0%,transparent_70%)]',
  },
  indigo: {
    bg: 'bg-indigo-500',
    text: 'text-indigo-500',
    glow: 'group-hover:shadow-indigo-500/20',
    hoverGlow: 'hover:shadow-indigo-500/15',
    border: 'hover:border-indigo-500/45',
    badge: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    glazeCard:
      'from-indigo-500/[0.06] via-card/85 to-sky-500/[0.08] dark:from-indigo-500/[0.12] dark:via-card/65 dark:to-sky-500/[0.12] border-indigo-500/20 hover:border-indigo-500/45',
    glazeIcon:
      'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 border-indigo-500/25 group-hover:bg-indigo-500 group-hover:text-white group-hover:shadow-indigo-500/30',
    glazeRadial: 'bg-[radial-gradient(circle,rgba(99,102,241,0.18)_0%,transparent_70%)]',
  },
}

export function getServiceColorClasses(color: string): ServiceColorClasses {
  return SERVICE_COLOR_MAP[color] ?? SERVICE_COLOR_MAP.amber!
}
