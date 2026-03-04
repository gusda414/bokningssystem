import mongoose from 'mongoose'

export interface IRoom {
  _id: mongoose.Types.ObjectId
  name: string
  capacity: number
}

const roomSchema = new mongoose.Schema<IRoom>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    capacity: { type: Number, required: true, min: 1, max: 500 },
  },
  { timestamps: true }
)

export default mongoose.models.Room || mongoose.model<IRoom>('Room', roomSchema)
