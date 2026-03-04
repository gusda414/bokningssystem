'use client'

interface DeviceFrameProps {
  children: React.ReactNode
}

const FRAME_WIDTH = 420
const FRAME_HEIGHT = 852

export default function DeviceFrame({ children }: DeviceFrameProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-500 p-4 md:p-8">
      {/* iPhone-style device frame */}
      <div
        className="relative flex overflow-hidden rounded-[2.5rem] border-[10px] border-neutral-800 bg-neutral-800 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
        style={{
          width: FRAME_WIDTH + 20,
          height: FRAME_HEIGHT + 20,
          maxHeight: 'min(872px, calc(100vh - 2rem))',
        }}
      >
        {/* Notch (Dynamic Island style) */}
        <div
          className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-b-xl bg-neutral-900"
          style={{ width: 100, height: 26 }}
        />
        {/* Screen content area - fixed 393×852 viewport, grid layout */}
        <div
          className="phone-view absolute left-0 overflow-hidden rounded-[1.75rem] bg-[#ECECEC]"
          style={{
            top: 36,
            width: FRAME_WIDTH,
            height: FRAME_HEIGHT,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
