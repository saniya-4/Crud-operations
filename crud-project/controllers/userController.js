const User=require("../models/user");
const createUser=async(req,res)=>
{
    try{
        const user=new User(req.body);
        await user.save();
        res.json({message:"User Created",user});
    }catch(error)
    {
        res.status(400).json({error:"Failed to create User"})
    }
}
const getAllUsers=async(req,res)=>
{
    const users=await User.find();
    res.json(users);

}
const getUserById=async(req,res)=>
{
    try{
        const user=await User.findById(req.params.id);
        if(!user)
        {
            return res.status(400).json({error:"User not found"});
        
        }
        res.json(user);
    }catch(error)
    {
        res.status(500).json({error:"Error fetching user"});
    }

}
const updateUser=async(req,res)=>
{
    try{
        const updateUser=await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.json({message:"User Updated",updateUser});

    }catch(error)
    {
        res.status(500).json({error:"Error updating the user"});
    }
}
const deleteUser=async(req,res)=>
{
    try{
        await User.findByIdAndDelete(req.params.id);
        res.json({message:"User deleted"});
    }catch(error)
    {
        res.status(500).json({error:"Error deleting the user"});
    }
}
module.exports={createUser,getAllUsers,getUserById,updateUser,deleteUser};