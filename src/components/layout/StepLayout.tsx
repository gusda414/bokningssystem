'use client'

interface StepLayoutProps {
  scrollContent: React.ReactNode
  footerContent: React.ReactNode
  scrollClassName?: string
}

export default function StepLayout({
  scrollContent,
  footerContent,
  scrollClassName = '',
}: StepLayoutProps) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className={`min-w-0 flex-1 overflow-auto px-4 py-0 ${scrollClassName}`.trim()}>
        {scrollContent}
      </div>
      <div className="shrink-0 px-4 pb-[53px] pt-4">{footerContent}</div>
    </div>
  )
}
