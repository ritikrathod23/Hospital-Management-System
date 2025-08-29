import mongoose from "mongoose"
import dotenv from "dotenv";
dotenv.config();


const url = process.env.MONGOOSE_URL

// console.log("Mongo URI:", process.env.MONGOOSE_URL);

const mongooseConnect = () =>{
    mongoose.connect(url)
        .then(() => console.log("Connected to MongoDB"))
        .catch((error) => console.error(error, "can not connect to mongoose")
        );

}

export default mongooseConnect;