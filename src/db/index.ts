import mongoose from 'mongoose';
console.log("Mongoose connection state:", mongoose.connection.readyState);
export const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) {
      throw new Error(" No MongoDB URI provided in MONGO_URI");
    }

    const client = await mongoose.connect(mongoURI, { dbName: 'travel-journal' });
    console.log(`Connected to MongoDB @ ${client.connection.host} - ${client.connection.name}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};
