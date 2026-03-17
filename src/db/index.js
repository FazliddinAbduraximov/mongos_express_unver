import { connect } from "mongoose";
import { config } from "dotenv";
config();

export async function ConnectDb(){
    try {
        await connect(process.env.MONGO_URI);
        console.log('Database connected');
    } catch (error) {
        console.log('Database connection error ');
        process.exit(1);
    }
}