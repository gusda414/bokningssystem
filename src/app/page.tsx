'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import BookRoom from '@/components/BookRoom'
import ChooseTime from '@/components/ChooseTime'
import WhoBooks from '@/components/WhoBooks'
import Confirmation from '@/components/Confirmation'
import DeviceFrame from '@/components/DeviceFrame'
import ErrorBoundary from '@/components/ErrorBoundary'
import { useBooking } from '@/hooks/useBooking'

function HomeContent() {
  const searchParams = useSearchParams()
  const [devicePreview, setDevicePreview] = useState(
    () => searchParams.get('device') !== '0'
  )

  useEffect(() => {
    setDevicePreview(searchParams.get('device') !== '0')
  }, [searchParams])

  const togglePreview = () => {
    const next = !devicePreview
    setDevicePreview(next)
    const url = new URL(window.location.href)
    url.searchParams.set('device', next ? '1' : '0')
    window.history.replaceState({}, '', url.toString())
  }

  const { step, booking, setBooking, goBack, goNext, startNewBooking, showBack } =
    useBooking()

  const content = (
    <>
      {/* Toggle: device preview vs full-width */}
      <button
        type="button"
        onClick={togglePreview}
        className="fixed right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 shadow-md transition hover:bg-gray-50 hover:text-gray-900"
        aria-label={devicePreview ? 'Visa full bredd' : 'Visa enhetsförhandsgranskning'}
        title={devicePreview ? 'Visa full bredd' : 'Visa enhetsförhandsgranskning'}
      >
        {devicePreview ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12" y2="18" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        )}
      </button>
      <main
        className={`bg-[#ECECEC] ${devicePreview ? 'phone-grid' : 'min-h-screen p-4 pb-8 md:p-8'}`}
        style={devicePreview ? undefined : { paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
      >
        <header className={`flex min-h-[44px] shrink-0 items-center ${devicePreview ? 'phone-grid-header px-grid-gutter-phone' : 'mb-4'}`}>
          {showBack && (
            <button
              type="button"
              onClick={goBack}
              className="min-h-[44px] min-w-[44px] touch-manipulation rounded-lg px-2 text-left text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
              aria-label="Tillbaka"
            >
              <span className="flex items-center gap-1">← Tillbaka</span>
            </button>
          )}
        </header>

        <div
          className={`${devicePreview ? 'phone-grid-content w-full overflow-x-hidden px-grid-gutter-phone' : 'mx-auto max-w-2xl'}`}
        >
        {step === 'book' && (
          <BookRoom onNext={goNext} fixedLayout={devicePreview} />
        )}
        {step === 'time' && (
          <ChooseTime
            booking={booking}
            setBooking={setBooking}
            onNext={goNext}
            fixedLayout={devicePreview}
          />
        )}
        {step === 'who' && (
          <WhoBooks
            booking={booking}
            setBooking={setBooking}
            onConfirm={goNext}
            fixedLayout={devicePreview}
          />
        )}
        {step === 'confirm' && (
          <Confirmation
            booking={booking}
            fixedLayout={devicePreview}
            onNewBooking={startNewBooking}
          />
        )}
        </div>
      </main>
    </>
  )

  return (
    <ErrorBoundary>
      {devicePreview ? <DeviceFrame>{content}</DeviceFrame> : content}
    </ErrorBoundary>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#ECECEC]">Laddar...</div>}>
      <HomeContent />
    </Suspense>
  )
}
