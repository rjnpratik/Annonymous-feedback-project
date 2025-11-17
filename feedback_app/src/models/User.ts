import mongoose, { Schema, Document } from 'mongoose';

// Defines the TypeScript interface for a Message document.
// This sets the type-checking for what a Message object looks like.
export interface Message extends Document {
  content: string;
  createdAt: Date;
}

// Defines the Mongoose Schema for a Message.
// This schema will be embedded as a sub-document within the User schema.
// It specifies the data types, requirements, and default values for messages.
const MessageSchema: Schema<Message> = new mongoose.Schema({
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

// Defines the TypeScript interface for a User document.
// This sets the type-checking for what a User object looks like,
// including its properties and the array of embedded Message documents.
export interface User extends Document {
  username: string;
  email: string;
  password: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
  isVerified: boolean;
  isAcceptingMessages: boolean;
  messages: Message[];
}

// Defines the Mongoose Schema for a User.
// This is the main schema for the 'users' collection in MongoDB.
// It outlines all the fields, their types, validation rules (required, unique, etc.),
// and default values for a user. It also embeds the MessageSchema
// to store an array of messages directly within the user document.
const UserSchema: Schema<User> = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    trim: true,
    unique: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [/.+\@.+\..+/, 'Please use a valid email address'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  verifyCode: {
    type: String,
    required: [true, 'Verify Code is required'],
  },
  verifyCodeExpiry: {
    type: Date,
    required: [true, 'Verify Code Expiry is required'],
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isAcceptingMessages: {
    type: Boolean,
    default: true,
  },
  messages: [MessageSchema],
});

// Creates and exports the Mongoose User model.
// This pattern prevents Mongoose errors

