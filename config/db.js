import mongoose from "mongoose";

const connectDb = async () => {

    try {
        const uri = process.env.MONGOURI;
        const connection = await mongoose.connect(uri);

        console.log("Connected with Database", connection.connection.host);
    }
    catch(e){
        console.error(`Error while connecting with database ${e.message}`);
    }
}

export default connectDb;