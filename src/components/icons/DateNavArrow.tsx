'use client'

interface DateNavArrowProps {
  direction: 'left' | 'right'
  'aria-label': string
  onClick: () => void
}

export default function DateNavArrow({ direction, 'aria-label': ariaLabel, onClick }: DateNavArrowProps) {
  const pathD = direction === 'left' ? 'M18 12H10M10 12L14 8M10 12L14 16' : 'M6 12H14M14 12L10 8M14 12L10 16'

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-black hover:bg-gray-100"
      aria-label={ariaLabel}
    >
      <svg
        width={14}
        height={14}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#000"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={pathD} />
      </svg>
    </button>
  )
}
