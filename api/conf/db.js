import mongoose from "mongoose";
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    const dbName = process.env.DB_NAME || "NeGo";

    if (!mongoUri) {
      throw new Error("MONGODB_URI is not defined in .env");
    }

    const connection = await mongoose.connect(mongoUri, { dbName });
    console.log(`Database connected successfully: ${connection.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
