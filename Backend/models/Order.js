import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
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

const orderSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true, 
    unique: false
  },
  items: [orderItemSchema],
   returnDate: { 
    type: Date, 
    required: true 
  },
   totalPrice: { 
    type: Number, 
    required: true 
  },
 status: { 
    type: String, 
    enum: ["pending", "accepted", "declined","returned"], 
    default: "pending" 
  },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
