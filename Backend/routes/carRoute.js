import multer from "multer";
import path from "path";
import express from "express";
//import {protect,admin} from "../middleware/authMiddleware.js";
import { addCar, viewCars,getCarById, Fetchcars,updateCar,deleteCar
} from "../controllers/carController.js";
import {verifyUser, AdminGrant} from '../middleware/Middlewares.js';
import { Verify } from "crypto";

const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(process.cwd(), "./car_uploads"));
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });
const  uploadFiles= upload.fields([
  {name: "featured_image", maxCount:1},

 {name:"car_images",maxCount :3} ,
]);
const  uploadFilesUpdated= upload.single("featured_image");
router.post("/upload", verifyUser,AdminGrant,uploadFiles,addCar); 
router.post("/update/:id",verifyUser,AdminGrant, uploadFilesUpdated,updateCar); 
router.get("/view", viewCars); 
router.get("/fetchall",verifyUser, Fetchcars); 
router.delete("/delete/:id",verifyUser,AdminGrant, deleteCar); 
router.get("/:id",verifyUser, getCarById); 
export default router;

