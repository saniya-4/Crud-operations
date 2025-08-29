const mongoose=require('mongoose');
const connectDb=async()=>
{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/crudDb");
        console.log("mongodb connected");
    }catch(error)
    {
        console.log("Mongodb connection failed",error);
    }
}
;
module.exports=connectDb;