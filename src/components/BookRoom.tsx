'use client'

import Button from '@/components/ui/Button'
import StepLayout from '@/components/layout/StepLayout'

interface BookRoomProps {
  onNext: () => void
  fixedLayout?: boolean
}

export default function BookRoom({ onNext, fixedLayout }: BookRoomProps) {
  const button = <Button onClick={onNext}>Boka</Button>
  if (fixedLayout) {
    return (
      <StepLayout
        scrollContent={<h1 className="heading-hero">Boka ett rum</h1>}
        footerContent={button}
        scrollClassName="pt-[68px]"
      />
    )
  }
  return (
    <div className="max-w-content rounded-lg bg-white p-8 shadow-sm">
      <h1 className="heading-hero mb-12 font-normal leading-[100%] tracking-[-0.03em] text-black">Boka ett rum</h1>
      {button}
    </div>
  )
}
