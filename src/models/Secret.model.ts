import mongoose, { Document, Schema } from "mongoose";

export interface IHint {
  text: string;
  order: number;
}

export interface ISecret extends Document {
  userId: mongoose.Types.ObjectId;
  secretId: string;
  title: string;
  encryptedContent: string;
  hints: IHint[];
  theme: string;
  createdAt: Date;
  viewCount: number;
  lastViewedAt?: Date;
}

const hintSchema = new Schema<IHint>(
  {
    text: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
    },
  },
  { _id: false },
);

const secretSchema = new Schema<ISecret>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  secretId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  encryptedContent: {
    type: String,
    required: true,
  },
  hints: [hintSchema],
  theme: {
    type: String,
    enum: [
      "gryffindor",
      "slytherin",
      "ravenclaw",
      "hufflepuff",
      "magic",
      "love",
      "dark",
    ],
    default: "magic",
  },
  viewCount: {
    type: Number,
    default: 0,
  },
  lastViewedAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model<ISecret>("Secret", secretSchema);
