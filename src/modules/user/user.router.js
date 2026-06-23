import express from "express";
import {  userController } from "./user.controller.js";

const router = express.Router();

// Save user after Firebase authentication
router.post("/save", userController.saveUser);

// Get user by UID
router.get("/uid/:uid", userController.getUserByUID);

// Get user by email
router.get("/email/:email", userController.getUserByEmail);

export  const userRouter = router