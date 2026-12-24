import mongoose from "mongoose";


export const connectDB = async () => {
    const mongodbUri = process.env.MONGODB_URI;
    if (!mongodbUri) {
        console.log("MONGODB_URI is not defined in environment variables")
        process.exit(1)
    }
    try {
        mongoose.connection.on('connected', () => {
            console.log("MongoDB connected");
        })
        await mongoose.connect(mongodbUri)
    } catch (error) {
        console.log("Failed to connect to MongoDB:", error?.message || error);
        process.exit(1);
    }

}