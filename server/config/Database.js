import mongoose from "mongoose";


const Database = async()=>{
    try {
        const con = await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database connect successfull",con.connection.host)
    } catch (error) {
        console.log("connection failed")
    }
}
export default Database