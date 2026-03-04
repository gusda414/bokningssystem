'use client'

interface CheckboxProps {
  checked: boolean
  onChange: () => void
  label: React.ReactNode
}

export default function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <label className="slot-text flex min-h-[44px] cursor-pointer items-center gap-3 px-4 py-2 hover:bg-gray-50 active:bg-gray-100">
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-[#757575] box-border">
        <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
        {checked && (
          <svg
            width={16}
            height={16}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#004D40"
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 12l5 5L20 7" />
          </svg>
        )}
      </span>
      <span>{label}</span>
    </label>
  )
}
