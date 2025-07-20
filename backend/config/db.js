import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb://localhost:27017/foodiefrenzy')
        .then(() => console.log('DB CONNECTED'));
}

