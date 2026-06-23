import { database } from "../../config/db.js";

const categoriesCollection = () => database.collection("categories");
const foodItemsCollection = () => database.collection("foodItems");

// Create category
const createCategory = async (categoryData) => {
    try {
        const result = await categoriesCollection().insertOne(categoryData);
        return result;
    } catch (error) {
        throw error;
    }
};

// Get all categories
const getAllCategories = async () => {
    try {
        const categories = await categoriesCollection().find({}).toArray();
        return categories;
    } catch (error) {
        throw error;
    }
};

// Get category by ID
const getCategoryById = async (id) => {
    try {
        const category = await categoriesCollection().findOne({ _id: id });
        return category;
    } catch (error) {
        throw error;
    }
};

// Update category
const updateCategory = async (id, updateData) => {
    try {
        const result = await categoriesCollection().updateOne(
            { _id: id },
            { $set: updateData }
        );
        return result;
    } catch (error) {
        throw error;
    }
};

// Delete category
const deleteCategory = async (id) => {
    try {
        const result = await categoriesCollection().deleteOne({ _id: id });
        return result;
    } catch (error) {
        throw error;
    }
};


const createFoodItem = async (foodData) => {
    try {
        const result = await foodItemsCollection().insertOne(foodData);
        return result;
    } catch (error) {
        throw error;
    }
};

// Get all food items
const getAllFoodItems = async () => {
    try {
        const foodItems = await foodItemsCollection().find({}).toArray();
        return foodItems;
    } catch (error) {
        throw error;
    }
};

// Get food item by ID
const getFoodItemById = async (id) => {
    try {
        const foodItem = await foodItemsCollection().findOne({ _id: new ObjectId(id) });
        return foodItem;
    } catch (error) {
        throw error;
    }
};

// Update food item
const updateFoodItem = async (id, updateData) => {
    try {
        const result = await foodItemsCollection().updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );
        return result;
    } catch (error) {
        throw error;
    }
};

// Delete food item
const deleteFoodItem = async (id) => {
    try {
        const result = await foodItemsCollection().deleteOne({ _id: new ObjectId(id) });
        return result;
    } catch (error) {
        throw error;
    }
};

export const adminServer = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,

    createFoodItem,
    getAllFoodItems,
    getFoodItemById,
    updateFoodItem,
    deleteFoodItem
};