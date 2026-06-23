import express from "express";
import { adminController } from "./admin.controller.js";

const router = express.Router();

// Category routes
router.post("/categories", adminController.addCategory);
router.get("/categories", adminController.getAllCategories);
router.get("/categories/:id", adminController.getCategoryById);
router.put("/categories/:id", adminController.updateCategory);
router.delete("/categories/:id", adminController.deleteCategory);

router.post("/food-items", adminController.addFoodItem);
router.get("/food-items", adminController.getAllFoodItems);
router.get("/food-items/:id", adminController.getFoodItemById);
router.put("/food-items/:id", adminController.updateFoodItem);
router.delete("/food-items/:id", adminController.deleteFoodItem)

export const adminRouter = router;