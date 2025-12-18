import mongoose from "mongoose";

const bookingItemSchema = new mongoose.Schema({
  car: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Car", 
    required: true 
  },
   days: { 
    type: Number, 
    required: true 
  },
   pickupDate: { 
    type: Date, 
    required: true 
  },
   subtotal: { 
    type: Number, 
    required: true 
  },

});

const bookingSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true, 
    unique: true
  },
  items: [bookingItemSchema],
   returnDate: { 
    type: Date, 
    required: true 
  },
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
