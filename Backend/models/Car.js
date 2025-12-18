import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,          // e.g., "Toyota Corolla"
    trim: true
  },
  brand: {
    type: String,
    required: true,          // e.g., "Toyota"
    trim: true
  },
  modelYear: {
    type: Number,            // e.g., 2022
    required: true
  },
  transmission: {
    type: String,
    enum: ["Automatic", "Manual"],
    default:"Automatic",
    required: true
  },
  fuelType: {
    type: String,
    enum: ["Petrol", "Diesel", "Hybrid", "Electric"],
    default:"Petrol",
    required: true
  },
  seats: {
    type: Number,
    required: true,
    default: 4
  },
  color: {
    type: String,
     default:"black",
  },
  pricePerDay: {
    type: Number,
    required: true
  },
  available: {
    type: Boolean,
    default: true
  },
  features: {
    
      type: String ,
       default:"AC,Bluetooth,GPS",          // e.g., "AC", "Bluetooth", "GPS"
    
  },
  description: {
    type: String,
    trim: true,
     default:"This car has tge best features in town",
  },
  featured_image: {
    type: String
  },
  car_images: {
    type: [String],          // Array of image URLs or filenames
   validate: [arrayLimit, "{PATH} exceeds the limit of 3"]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Helper function to limit image array length
function arrayLimit(val) {
  return val.length <= 3;
}

export default mongoose.model("Car", carSchema);