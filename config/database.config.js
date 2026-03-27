const mongoose = require("mongoose");
const dbConnect= async()=>{
try{
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Database Connected ${conn.connection.host}`);
}
catch(err){
console.log(`Database Connection Failed: ${err.message}`);
process.exit(1);
}
}

module.exports = dbConnect;