import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOURI)
        console.log("Database is connected!");
    } catch (error) {
        console.log("database error", error);
    }

}

export default connectDB