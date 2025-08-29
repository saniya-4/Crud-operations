const express=require("express")

const connectDb=require('./config/db');
const userRoutes=require('./routes/userRoutes')
const app=express();
app.use(express.json());
connectDb();
app.use("/users",userRoutes);
const PORT=4000;

app.listen(PORT,()=>
{
    console.log(`server running on the PORT ${PORT}`);
})
