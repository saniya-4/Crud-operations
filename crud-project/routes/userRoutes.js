const expresss=require("express")
const {createUser,getAllUsers,getUserById,updateUser,deleteUser}=require('../controllers/userController');
const router=expresss.Router();
router.post("/",createUser);
router.get("/",getAllUsers);
router.get("/:id",getUserById);
router.put("/:id",updateUser);
router.delete("/:id",deleteUser);
module.exports=router;