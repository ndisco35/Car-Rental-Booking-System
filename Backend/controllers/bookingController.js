
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";
// @desc Add product to cart
export const addToBooking = async (req, res) => {
  try {
    const { carId,days,pickupDate,returnDate,subtotal,userId} = req.body;
    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ message: "car not found" });

    let booking = await Booking.findOne({ user: userId });
    if (!booking) {
      booking = new Booking({ user: userId, items: [] , returnDate});
    }
     const itemIndex = booking.items.findIndex(item => item.car.toString() === carId);
     if(itemIndex > -1){ 
      return res.status(404).json({message:"Car already added to Booking"});
     }else{
      booking.items.push({ car: carId, days,pickupDate,subtotal});
     }
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// view bookings
export const getBooking = async (req, res) => {
  try {
    const booking = await Booking.find({user: req.params.id }).populate("items.car");
    if (!booking) return res.json({ items: [] });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//remove car from bookings
export const removeFrombooking = async (req, res) => {
  try {
    const { userId, carId } = req.params;

    const book = await Booking.findOne({ user: userId });
    if (!book) return res.status(404).json({ message: "Booking not found" });

    book.items = book.items.filter((item) => item.car.toString() !== carId);
    await book.save();

    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
