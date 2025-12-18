import Order from "../models/Order.js";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

// @desc Place new order from cart
export const placeOrder = async (req, res) => {
  try {
    const { userId } = req.body;

    // find the user's booking
    const book = await Booking.findOne({user: userId }).populate("items.car");

    if (!book || !book.items || book.items.length === 0) {
      return res.status(400).json({ message: "Booking is empty" });
    }

    // calculate total price
    const totalPrice = book.items.reduce((acc, item) => acc + item.subtotal, 0);
    const date= new Date();
    // create new order
    const order = new Order({
      user: userId,
      items: book.items.map((item) => ({
        car: item.car._id,
        days: item.days,
        pickupDate: item.pickupDate,
        subtotal: item.subtotal,
      })),
      pickupDay:book.pickupDay,
      returnDate:book.returnDate,
      totalPrice,
    });

    await order.save();

    // clear user's booking after placing order
    book.items = [];
    await book.save();

    res.status(201).json(order);
  } catch (err) {
    console.error("🔥 Full error details 🔥");
  console.error("Name:", err.name);
  console.error("Message:", err.message);
  console.error("Stack:", err.stack);
  res.status(500).json({ message: err.message });
  }
};

// @desc Get all orders (Admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user").populate("items.car");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// @desc Get all orders (Admin)
export const getOrderById = async (req, res) => {
  const {id}= req.params;
  try {
    const orders = await Order.findById(id).populate("items.car");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//Admin update order status

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } =req.params;
    const { status } = req.body; // e.g., "pending", "accepted", "returned"
console.log("Order ID from params:", id);

    // Fetch the order and populate cars
    const order = await Order.findById(id).populate("items.car");
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Prevent redundant updates
    if (order.status === status) {
      return res.status(400).json({ message: `Order is already marked as "${status}".` });
    }

    // Prepare the car IDs from this order
    const carIds = order.items.map((item) => item.car._id);

    // CASE 1: When order goes from pending → accepted
    if (order.status === "pending" && status === "accepted") {
      await Car.updateMany(
        { _id: { $in: carIds } },
        { $set: { available: false } }
      );
    }
    // CASE 2: When order is marked as returned
    if (status === "returned") {
      await Car.updateMany(
        { _id: { $in: carIds } },
        { $set: { available: true } }
      );
    }

    // Update the order status
    order.status = status;
    await order.save();

    res.json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
//returning cars
export const ReturningCars = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // start of today
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); // start of tomorrow

    // Find orders where returnDate is today
    const orders = await Order.find({
      returnDate: { $gte: today, $lt: tomorrow }
    })
      .populate("user")
      .populate("items.car");
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
