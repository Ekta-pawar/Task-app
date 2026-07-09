import mongoose from "mongoose";

export const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected DB");
    }
    catch (error) {
        console.log(error);
        process.exit(1);
    }
};