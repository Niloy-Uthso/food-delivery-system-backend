 import { userServer } from "./user.server.js";

// Save user after Firebase authentication
 const saveUser = async (req, res) => {
    try {
        const { email, uid, displayName, photoURL, phoneNumber, role } = req.body;

        // Validate required fields
        if (!email || !uid) {
            return res.status(400).json({
                success: false,
                message: "Email and UID are required"
            });
        }

        // Check if user already exists
        const existingUser = await findUserByEmail(email);
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists with this email"
            });
        }

        // Check if user exists with same UID
        const existingUserByUID = await findUserByUID(uid);
        if (existingUserByUID) {
            return res.status(409).json({
                success: false,
                message: "User already exists with this UID"
            });
        }

        // Create new user
        const newUser = {
            email,
            uid,
            displayName: displayName || "",
            photoURL: photoURL || "",
            phoneNumber: phoneNumber || "",
            role: role || "customer", // Default role: customer
            createdAt: new Date(),
            updatedAt: new Date(),
            isActive: true,
            address: "",
            orders: [],
            paymentMethods: []
        };

        const result = await userServer.createUser(newUser);
        
        if (result.insertedId) {
            return res.status(201).json({
                success: true,
                message: "User created successfully",
                data: {
                    ...newUser,
                    _id: result.insertedId
                }
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create user"
        });

    } catch (error) {
        console.error("Error saving user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get user by UID
 const getUserByUID = async (req, res) => {
    try {
        const { uid } = req.params;
        
        if (!uid) {
            return res.status(400).json({
                success: false,
                message: "UID is required"
            });
        }

        const user = await userServer.findUserByUID(uid);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        console.error("Error getting user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get user by email
 const getUserByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const user = await userServer.findUserByEmail(email);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        console.error("Error getting user:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const userController=
 {
     saveUser,
      getUserByUID,
       getUserByEmail
    
    };