import { mongoose } from "mongoose";

export const connectDB = async () => {
  try {
    const connection = await mongoose.connect(
      "mongodb://localhost:27017/egovernance",
    );
    console.log(`MONGO DB CONNECTED : ${connection.connection.host}`);
  } catch (error) {
    console.error(`Error " ${error.message}`);
  }
};
