import { database } from "../../config/db.js";

const usersCollection = () => database.collection("users");

 
 const createUser = async (userData) => {
    try {
        const result = await usersCollection().insertOne(userData);
        return result;
    } catch (error) {
        throw error;
    }
};

 
 const findUserByEmail = async (email) => {
    try {
        const user = await usersCollection().findOne({ email });
        return user;
    } catch (error) {
        throw error;
    }
};

 
 const findUserByUID = async (uid) => {
    try {
        const user = await usersCollection().findOne({ uid });
        return user;
    } catch (error) {
        throw error;
    }
};

 
 const updateUser = async (uid, updateData) => {
    try {
        const result = await usersCollection().updateOne(
            { uid },
            { $set: updateData }
        );
        return result;
    } catch (error) {
        throw error;
    }
};

export const userServer=
 { 
    createUser, 
    findUserByEmail, 
    findUserByUID,
     updateUser 
    
    };