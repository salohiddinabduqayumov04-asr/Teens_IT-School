import { Bot, BrainCircuit, Code2, Cpu, Rocket } from 'lucide-react'
import type { Teacher } from '../../data/site'

const ICONS = {
  robot: Bot,
  ai: BrainCircuit,
  code: Code2,
  chip: Cpu,
  rocket: Rocket,
} as const

interface AvatarProps {
  teacher: Teacher
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ teacher, size = 'lg', className = '' }: AvatarProps) {
  const Icon = ICONS[teacher.icon]
  const [from, to] = teacher.accent

  return (
    <span
      className={`teacher-avatar teacher-avatar--${size} ${className}`}
      style={{
        backgroundImage: `radial-gradient(120% 120% at 22% 12%, ${to}4D 0%, transparent 52%), linear-gradient(145deg, ${from} 10%, ${to} 165%)`,
      }}
      aria-hidden="true"
    >
      <span className="teacher-avatar-grid" />
      <span className="teacher-avatar-initials">{teacher.initials}</span>
      <span className="teacher-avatar-badge">
        <Icon size={size === 'sm' ? 11 : 14} strokeWidth={2.2} />
      </span>
    </span>
  )
}
