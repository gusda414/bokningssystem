import mongoose from 'mongoose'

export interface IBooking {
  _id: mongoose.Types.ObjectId
  roomId: mongoose.Types.ObjectId
  date: Date
  startTime: string
  endTime: string
  bookedByName: string
}

const bookingSchema = new mongoose.Schema<IBooking>(
  {
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
    date: { type: Date, required: true },
    startTime: {
      type: String,
      required: true,
      match: /^\d{2}:\d{2}$/,
    },
    endTime: {
      type: String,
      required: true,
      match: /^\d{2}:\d{2}$/,
    },
    bookedByName: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
  },
  { timestamps: true }
)

bookingSchema.index({ roomId: 1, date: 1, startTime: 1 }, { unique: true })

export default mongoose.models.Booking || mongoose.model<IBooking>('Booking', bookingSchema)
