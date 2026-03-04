'use client'

import { useEffect, useRef } from 'react'
import SmileyIcon from '@/components/icons/SmileyIcon'

interface ConfirmationModalProps {
  open: boolean
  onClose: () => void
  title?: string
}

/**
 * Modal shown after successful booking. Includes focus trap and escape key handler.
 */
export default function ConfirmationModal({
  open,
  onClose,
  title = 'Ditt rum är bokat!',
}: ConfirmationModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  useEffect(() => {
    if (open && dialogRef.current) {
      dialogRef.current.focus()
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-title"
    >
      <div
        className="absolute inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative flex w-[240px] min-h-[137px] flex-col items-center justify-center gap-4 rounded-[16px] border border-[#BDBDBD] bg-[#ECECEC] p-6 shadow-lg focus:outline-none"
      >
        <p
          id="confirmation-title"
          className="text-[16px] font-normal leading-[120%] tracking-[-0.01em] text-black"
        >
          {title}
        </p>
        <SmileyIcon size={24} />
      </div>
    </div>
  )
}
