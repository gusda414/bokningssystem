'use client'

import { useState, useEffect } from 'react'
import { format, addDays, startOfDay, subDays } from 'date-fns'
import { sv } from 'date-fns/locale'
import type { BookingState } from '@/types'
import type { RoomResponse, SlotResponse } from '@/types'
import { AVAILABILITY_HOURS_COUNT, AVAILABILITY_START_HOUR } from '@/lib/constants'
import Button from '@/components/ui/Button'
import StepLayout from '@/components/layout/StepLayout'
import DateNavArrow from '@/components/icons/DateNavArrow'
import ChevronDown from '@/components/icons/ChevronDown'
import Checkbox from '@/components/ui/Checkbox'

interface ChooseTimeProps {
  booking: BookingState
  setBooking: (b: BookingState | ((prev: BookingState) => BookingState)) => void
  onNext: () => void
  fixedLayout?: boolean
}

export default function ChooseTime({ booking, setBooking, onNext, fixedLayout }: ChooseTimeProps) {
  const [rooms, setRooms] = useState<RoomResponse[]>([])
  const [slots, setSlots] = useState<SlotResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [roomPanelOpen, setRoomPanelOpen] = useState(false)
  const [appliedRoomIds, setAppliedRoomIds] = useState<string[]>([])
  const [tooltipSlot, setTooltipSlot] = useState<string | null>(null)
  const [dateRangeStart, setDateRangeStart] = useState(() =>
    startOfDay(new Date())
  )

  useEffect(() => {
    if (!tooltipSlot) return
    const close = () => setTooltipSlot(null)
    const t = setTimeout(() => {
      document.addEventListener('click', close)
    }, 0)
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
    }
  }, [tooltipSlot])

  const dateRangeEnd = addDays(dateRangeStart, 2)
  const dates = [
    dateRangeStart,
    addDays(dateRangeStart, 1),
    addDays(dateRangeStart, 2),
  ]

  useEffect(() => {
    fetch('/api/rooms')
      .then((res) => res.json())
      .then((data) => {
        setRooms(data)
        if (data.length > 0) {
          setBooking((prev) =>
            prev.selectedRoomIds.length === 0
              ? { ...prev, selectedRoomIds: data.map((r: RoomResponse) => r._id) }
              : prev
          )
        }
      })
      .catch(console.error)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- init rooms once on mount
  }, [])

  useEffect(() => {
    if (appliedRoomIds.length === 0 && booking.selectedRoomIds.length > 0) {
      setAppliedRoomIds(booking.selectedRoomIds)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync appliedRoomIds once on mount
  }, [])

  const applyFilter = () => {
    const ids = booking.selectedRoomIds
    if (ids.length === 0) return
    setAppliedRoomIds(ids)
    setRoomPanelOpen(false)
  }

  const idsToFetch = appliedRoomIds.length > 0 ? appliedRoomIds : booking.selectedRoomIds

  useEffect(() => {
    if (idsToFetch.length === 0) {
      setSlots([])
      return
    }
    setLoading(true)
    const start = format(dateRangeStart, 'yyyy-MM-dd')
    const end = format(addDays(dateRangeStart, 2), 'yyyy-MM-dd')
    const controller = new AbortController()
    fetch(
      `/api/availability?roomIds=${idsToFetch.join(',')}&startDate=${start}&endDate=${end}`,
      { signal: controller.signal }
    )
      .then((res) => res.json())
      .then(setSlots)
      .catch((err) => {
        if (err.name !== 'AbortError') console.error(err)
      })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [idsToFetch, dateRangeStart])

  const toggleRoom = (id: string) => {
    setBooking((prev) => {
      const has = prev.selectedRoomIds.includes(id)
      const next = has
        ? prev.selectedRoomIds.filter((x) => x !== id)
        : [...prev.selectedRoomIds, id]
      return { ...prev, selectedRoomIds: next }
    })
  }

  const selectSlot = (slot: SlotResponse) => {
    if (!slot.available) return
    const isAlreadySelected =
      booking.selectedSlot?.roomId === slot.roomId &&
      booking.selectedSlot?.date === slot.date &&
      booking.selectedSlot?.startTime === slot.startTime
    setBooking((prev) => ({
      ...prev,
      selectedSlot: isAlreadySelected
        ? null
        : {
            roomId: slot.roomId,
            roomName: slot.roomName,
            capacity: slot.capacity,
            date: slot.date,
            dateLabel: slot.dateLabel,
            startTime: slot.startTime,
            endTime: slot.endTime,
          },
    }))
  }

  const HOURS = Array.from(
    { length: AVAILABILITY_HOURS_COUNT },
    (_, i) => i + AVAILABILITY_START_HOUR
  )
  const getSlotsForDateTime = (dateStr: string, startTime: string) =>
    slots.filter((s) => s.date === dateStr && s.startTime === startTime)

  const canProceed = !!booking.selectedSlot

  const nextButton = (
    <Button onClick={onNext} disabled={!canProceed} className="shadow-sm">
      Nästa
    </Button>
  )

  const scrollContent = (
    <>
      <h2 className="heading-main mb-6 font-normal leading-[100%] tracking-[-0.03em] text-black">Välj en tid</h2>

      <div className="relative mb-6">
        <button
          type="button"
          onClick={() => setRoomPanelOpen(!roomPanelOpen)}
          className="input-text flex min-h-[45px] w-full max-w-[164px] touch-manipulation items-center justify-between gap-4 rounded-[8px] border border-[#BDBDBD] bg-white px-4 py-2 font-normal text-[#212121] transition hover:bg-gray-50 active:bg-gray-100"
          aria-expanded={roomPanelOpen}
          aria-haspopup="listbox"
        >
          {booking.selectedRoomIds.length} valda rum
          <ChevronDown open={roomPanelOpen} />
        </button>
        {roomPanelOpen && (
          <div className="absolute left-0 right-0 top-full z-10 mt-1 rounded-lg border border-gray-200 bg-white py-2 shadow-lg">
            {rooms.map((r) => (
              <Checkbox
                key={r._id}
                checked={booking.selectedRoomIds.includes(r._id)}
                onChange={() => toggleRoom(r._id)}
                label={
                  <>
                    {r.name} ({r.capacity} personer)
                  </>
                }
              />
            ))}
            <div className="mt-2 border-t border-gray-100 px-4 pt-2">
              <Button
                type="button"
                onClick={applyFilter}
                disabled={booking.selectedRoomIds.length === 0}
                className="min-h-[44px] py-2"
              >
                Filtera
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="mb-6 flex items-center justify-between">
        <DateNavArrow
          direction="left"
          aria-label="Föregående"
          onClick={() => setDateRangeStart((d) => subDays(d, 1))}
        />
        <span className="text-[16px] leading-[120%] tracking-[-0.01em] text-[#212121]">
          {format(dateRangeStart, 'd MMM', { locale: sv })} -{' '}
          {format(dateRangeEnd, 'd MMM', { locale: sv })}
        </span>
        <DateNavArrow
          direction="right"
          aria-label="Nästa"
          onClick={() => setDateRangeStart((d) => addDays(d, 1))}
        />
      </div>

      {idsToFetch.length === 0 ? (
        <div className="py-12 text-center text-gray-500">
          Välj rum och tryck på Filtera för att visa lediga tider
        </div>
      ) : loading ? (
        <div className="py-12 text-center text-gray-500">Laddar...</div>
      ) : (
        <div className="mb-6 -mx-10 min-w-0 overflow-hidden rounded-[8px] border border-[#BDBDBD] sm:-mx-0">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-[#BDBDBD] bg-white">
            {dates.map((d) => (
              <div key={format(d, 'yyyy-MM-dd')} className="border-r border-[#BDBDBD] px-3 py-3 text-center text-[16px] font-medium leading-[19px] tracking-[-0.01em] text-[#212121] last:border-r-0">
                {format(d, 'd MMM', { locale: sv })}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
            {HOURS.flatMap((h, rowIndex) => {
              const startTime = `${h.toString().padStart(2, '0')}:00`
              return dates.map((d, colIndex) => {
                const dateStr = format(d, 'yyyy-MM-dd')
                const cellSlots = getSlotsForDateTime(dateStr, startTime)
                const isLastRow = rowIndex === HOURS.length - 1
                const isLastCol = colIndex === dates.length - 1
                return (
                  <div
                    key={`${dateStr}-${startTime}`}
                    className={`flex min-h-[52px] flex-col gap-1 border-[#BDBDBD] bg-white p-2 ${!isLastCol ? 'border-r' : ''} ${!isLastRow ? 'border-b' : ''}`}
                  >
                    {cellSlots.map((slot) => {
                      const isSelected =
                        booking.selectedSlot?.roomId === slot.roomId &&
                        booking.selectedSlot?.date === slot.date &&
                        booking.selectedSlot?.startTime === slot.startTime
                      const slotKey = `${slot.roomId}-${slot.date}-${slot.startTime}`
                      const isBooked = !slot.available && !!slot.bookedByName
                      const showTooltip = tooltipSlot === slotKey
                      return (
                        <div
                          key={slotKey}
                          className="relative"
                          onMouseEnter={isBooked ? () => setTooltipSlot(slotKey) : undefined}
                          onMouseLeave={isBooked ? () => setTooltipSlot(null) : undefined}
                          onClick={isBooked ? (e) => { e.stopPropagation(); setTooltipSlot((k) => (k === slotKey ? null : slotKey)) } : undefined}
                        >
                          <button
                            type="button"
                            disabled={!slot.available}
                            onClick={() => selectSlot(slot)}
                            style={!slot.available ? { pointerEvents: 'none' } : undefined}
                            className={`slot-text box-border flex h-[60px] min-h-[60px] w-full flex-col justify-center overflow-hidden rounded-[4.41px] border px-3 py-2.5 text-left transition touch-manipulation ${
                              !slot.available
                                ? 'cursor-not-allowed border-[#BDBDBD] bg-[#F5F5F5] text-[#9E9E9E]'
                                : isSelected
                                  ? 'border-[#00695C] bg-[#004D40] text-white'
                                  : 'border-[#00695C] bg-white text-[#1C1B1F] hover:bg-gray-50'
                            }`}
                          >
                            <span className="flex flex-col gap-0.5 text-left">
                              <span className="block truncate leading-tight">{slot.roomName}</span>
                              <span className="block shrink-0 text-[12px] leading-tight opacity-90" title={`${slot.startTime}–${slot.endTime}`}>
                                ({slot.capacity}) {slot.startTime.slice(0, 2)}–{slot.endTime.slice(0, 2)}
                              </span>
                            </span>
                          </button>
                          {showTooltip && slot.bookedByName && (
                            <div
                              className="absolute bottom-full left-1/2 z-30 mb-1 -translate-x-1/2 rounded bg-neutral-800 px-2 py-1.5 text-xs text-white shadow-lg whitespace-nowrap"
                              role="tooltip"
                            >
                              Bokad av: {slot.bookedByName}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )
              })
            })}
          </div>
        </div>
      )}
    </>
  )

  if (fixedLayout) {
    return (
      <StepLayout scrollContent={scrollContent} footerContent={nextButton} />
    )
  }
  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      {scrollContent}
      {nextButton}
    </div>
  )
}
