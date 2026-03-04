'use client'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

const baseClass =
  'btn-text flex min-h-[48px] w-full touch-manipulation items-center justify-center rounded-[16px] border border-white/10 bg-[#1D1D1D] px-4 py-4 text-center text-white backdrop-blur-[25px] transition hover:opacity-90 active:bg-[#3C3C3C] disabled:cursor-not-allowed disabled:opacity-50'

export default function Button({ className, children, ...props }: ButtonProps) {
  return (
    <button className={className ? `${baseClass} ${className}` : baseClass} {...props}>
      {children}
    </button>
  )
}
