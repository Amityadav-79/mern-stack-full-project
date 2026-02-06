const mongoose = require('mongoose');
const mongoDbConnect = async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/passwordManager");
        console.log("MongoDb connected successfully");
    } catch (error) {
        console.log("Failed to connect MongoDB")
        
    }
}

module.exports = mongoDbConnect;