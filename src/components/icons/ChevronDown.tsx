'use client'

interface ChevronDownProps {
  className?: string
  open?: boolean
}

export default function ChevronDown({ className = '', open = false }: ChevronDownProps) {
  return (
    <svg
      className={`h-5 w-5 text-gray-500 transition ${open ? 'rotate-180' : ''} ${className}`.trim()}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}
