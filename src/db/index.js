import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGO_URL}/${DB_NAME}`
    ); //we can hold it in variable as mongoose returns a object
    console.log(`Mongo db connected: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.error("Mongo db connection error", error);
    process.exit(1);
  }
};

export default connectDB;
