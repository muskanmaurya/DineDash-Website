import mongoose from 'mongoose';

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI!);
        console.log("MongoDB connected");
    } catch (error) {
        console.log("Error in connectingDb",error);
    }
}

export default connectDB;