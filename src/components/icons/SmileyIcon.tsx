'use client'

interface SmileyIconProps {
  size?: number
}

export default function SmileyIcon({ size = 24 }: SmileyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#000000"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="9" cy="10" r="1" fill="#000000" stroke="none" />
      <circle cx="15" cy="10" r="1" fill="#000000" stroke="none" />
      <path d="M8 14.5 Q12 18 16 14.5" fill="none" />
    </svg>
  )
}
