import mongoose from "mongoose";

const db_connection = async () => {
    try {
        const connection = await mongoose.connect(process.env.DATABASE_URL);
        console.log("DataBase Connect Successfully: ");
    } catch (error) {
        console.error("DataBase Connection FAILED: ", error);
        throw error;
    }
}

export default db_connection;