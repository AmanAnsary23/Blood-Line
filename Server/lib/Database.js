import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`Database is connected: ${(await conn).Connection.host}`);
  } catch (error) {
    console.log("Error: ", error);
  }
};
