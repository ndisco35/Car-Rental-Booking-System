import Car from "../models/Car.js";
// @desc Create product (Admin)
export const addCar = async (req, res) => {
  try {
    const baseUrl= "http://localhost:3000";
    const folder= "/car_uploads/";
    const { name,brand,modelYear,pricePerDay,color,features,transmission,fuelType,seats, } = req.body;
    const Featured_imageFile=  req.files["featured_image"]?.[0];
    const featured_image= Featured_imageFile?`${baseUrl}${folder}${Featured_imageFile.filename}`:null;
    const imageFiles= req.files["car_images"]? req.files["car_images"].map(file=>`${baseUrl}${folder}${file.filename}`): [];
    if (!req.files) return res.status(400).json({ message: "Car image is required" });

    const car = new Car({
      name,
      brand,
      modelYear,
      transmission,
      fuelType,
      seats,
      color,
      pricePerDay,
      featured_image,
      car_images: imageFiles
     // car_images: `/cars/${req.files.filename}`, // store path relative to frontend
    });

    await car.save();
    res.status(201).json({message:"Car successfully added!"});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
/// Display only available cars (limit to 12)
export const viewCars = async (req, res) => {
  try {
    const cars = await Car.find({ available: true }).limit(12);
    res.status(200).json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// @get a car by id
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//fetch all cars
// @get a car by id
export const Fetchcars = async (req, res) => {
  try {
    const car = await Car.find();
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//update car details Admin
export const updateCar = async (req, res) => {
  try {
    const car = await Car.findById({_id:req.params.id});
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    // If a file is uploaded, update the image path
    if (req.file) {
      car.featured_image = `http://localhost:3000/car_uploads/${req.file.filename}`;
    }

    // Update text fields from form data (multer handles formData)
    car.name = req.body.name || car.name;
    car.brand = req.body.brand || car.brand;
    car.modelYear = req.body.modelYear || car.modelYear;
    car.pricePerDay = req.body.pricePerDay || car.pricePerDay;
    car.color = req.body.color || car.color;
    car.features = req.body.features || car.features;

    const updatecar = await car.save();
    res.json(updatecar);
  } catch (err) {
    console.error("Error updating car:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


//delete car
// @desc Delete car (Admin)
export const deleteCar= async (req, res) => {
  try {
    const car_id= req.params.id
    const car = await Car.findOneAndDelete({_id:car_id});
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json({ message: "Car  deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};