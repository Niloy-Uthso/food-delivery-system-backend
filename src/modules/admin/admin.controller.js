 import { ObjectId } from "mongodb";
import { adminServer } from "./admin.server.js";

// Add Category
const addCategory = async (req, res) => {
    try {
        const { name, icon } = req.body;

        // Validate required fields
        if (!name || !icon) {
            return res.status(400).json({
                success: false,
                message: "Category name and icon are required"
            });
        }

        // Check if category already exists
        const existingCategories = await adminServer.getAllCategories();
        const categoryExists = existingCategories.some(
            cat => cat.name.toLowerCase() === name.toLowerCase()
        );

        if (categoryExists) {
            return res.status(409).json({
                success: false,
                message: "Category already exists"
            });
        }

        // Create new category
        const newCategory = {
            name,
            icon,
            itemCount: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
            isActive: true
        };

        const result = await adminServer.createCategory(newCategory);

        if (result.insertedId) {
            return res.status(201).json({
                success: true,
                message: "Category added successfully",
                data: {
                    ...newCategory,
                    _id: result.insertedId
                }
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to add category"
        });

    } catch (error) {
        console.error("Error adding category:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get all categories
const getAllCategories = async (req, res) => {
    try {
        const categories = await adminServer.getAllCategories();
        
        return res.status(200).json({
            success: true,
            data: categories
        });

    } catch (error) {
        console.error("Error getting categories:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get category by ID
const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Category ID is required"
            });
        }

        const category = await adminServer.getCategoryById(id);
        
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: category
        });

    } catch (error) {
        console.error("Error getting category:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Update category
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, icon } = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Category ID is required"
            });
        }

        // Check if category exists
        const existingCategory = await adminServer.getCategoryById(id);
        if (!existingCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const updateData = {
            name: name || existingCategory.name,
            icon: icon || existingCategory.icon,
            updatedAt: new Date()
        };

        const result = await adminServer.updateCategory(id, updateData);

        if (result.modifiedCount > 0) {
            return res.status(200).json({
                success: true,
                message: "Category updated successfully"
            });
        }

        return res.status(200).json({
            success: true,
            message: "No changes made"
        });

    } catch (error) {
        console.error("Error updating category:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Delete category
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Category ID is required"
            });
        }

        // Check if category exists
        const existingCategory = await adminServer.getCategoryById(id);
        if (!existingCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const result = await adminServer.deleteCategory(id);

        if (result.deletedCount > 0) {
            return res.status(200).json({
                success: true,
                message: "Category deleted successfully"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to delete category"
        });

    } catch (error) {
        console.error("Error deleting category:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};


const addFoodItem = async (req, res) => {
    try {
        const { 
            name, 
            description, 
            price, 
            category, 
            image, 
            isVeg, 
            isAvailable, 
            preparationTime, 
            rating 
        } = req.body;

        // Validate required fields
        if (!name || !description || !price || !category || !image) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be filled"
            });
        }

        // Check if food item already exists
        const existingItems = await adminServer.getAllFoodItems();
        const itemExists = existingItems.some(
            item => item.name.toLowerCase() === name.toLowerCase()
        );

        if (itemExists) {
            return res.status(409).json({
                success: false,
                message: "Food item already exists"
            });
        }

        // Create new food item
        const newFoodItem = {
            name,
            description,
            price: parseFloat(price),
            category,
            image,
            isVeg: isVeg || true,
            isAvailable: isAvailable !== undefined ? isAvailable : true,
            preparationTime: parseInt(preparationTime) || 15,
            rating: parseFloat(rating) || 0,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await adminServer.createFoodItem(newFoodItem);

        if (result.insertedId) {
            // Update category item count
            const categoryData = await adminServer.getAllCategories();
            const categoryToUpdate = categoryData.find(cat => cat.name === category);
            if (categoryToUpdate) {
                await adminServer.updateCategory(categoryToUpdate._id, {
                    itemCount: (categoryToUpdate.itemCount || 0) + 1
                });
            }

            return res.status(201).json({
                success: true,
                message: "Food item added successfully",
                data: {
                    ...newFoodItem,
                    _id: result.insertedId
                }
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to add food item"
        });

    } catch (error) {
        console.error("Error adding food item:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get all food items
const getAllFoodItems = async (req, res) => {
    try {
        const foodItems = await adminServer.getAllFoodItems();
        
        return res.status(200).json({
            success: true,
            data: foodItems
        });

    } catch (error) {
        console.error("Error getting food items:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get food item by ID
const getFoodItemById = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Food item ID is required"
            });
        }

        const foodItem = await adminServer.getFoodItemById(id);
        
        if (!foodItem) {
            return res.status(404).json({
                success: false,
                message: "Food item not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: foodItem
        });

    } catch (error) {
        console.error("Error getting food item:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Update food item
const updateFoodItem = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Food item ID is required"
            });
        }

        const existingItem = await adminServer.getFoodItemById(id);
        if (!existingItem) {
            return res.status(404).json({
                success: false,
                message: "Food item not found"
            });
        }

        // If category is changing, update item counts
        if (updateData.category && updateData.category !== existingItem.category) {
            // Decrease old category count
            const oldCategory = await adminServer.getAllCategories();
            const oldCat = oldCategory.find(cat => cat.name === existingItem.category);
            if (oldCat) {
                await adminServer.updateCategory(oldCat._id, {
                    itemCount: Math.max(0, (oldCat.itemCount || 0) - 1)
                });
            }

            // Increase new category count
            const newCategory = await adminServer.getAllCategories();
            const newCat = newCategory.find(cat => cat.name === updateData.category);
            if (newCat) {
                await adminServer.updateCategory(newCat._id, {
                    itemCount: (newCat.itemCount || 0) + 1
                });
            }
        }

        updateData.updatedAt = new Date();
        const result = await adminServer.updateFoodItem(id, updateData);

        if (result.modifiedCount > 0) {
            return res.status(200).json({
                success: true,
                message: "Food item updated successfully"
            });
        }

        return res.status(200).json({
            success: true,
            message: "No changes made"
        });

    } catch (error) {
        console.error("Error updating food item:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Delete food item
const deleteFoodItem = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Food item ID is required"
            });
        }

        const existingItem = await adminServer.getFoodItemById(id);
        if (!existingItem) {
            return res.status(404).json({
                success: false,
                message: "Food item not found"
            });
        }

        // Decrease category item count
        const categoryData = await adminServer.getAllCategories();
        const category = categoryData.find(cat => cat.name === existingItem.category);
        if (category) {
            await adminServer.updateCategory(category._id, {
                itemCount: Math.max(0, (category.itemCount || 0) - 1)
            });
        }

        const result = await adminServer.deleteFoodItem(id);

        if (result.deletedCount > 0) {
            return res.status(200).json({
                success: true,
                message: "Food item deleted successfully"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to delete food item"
        });

    } catch (error) {
        console.error("Error deleting food item:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const adminController = {
    addCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,

    addFoodItem,
    getAllFoodItems,
    getFoodItemById,
    updateFoodItem,
    deleteFoodItem
};