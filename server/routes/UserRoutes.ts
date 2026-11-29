import {Router} from "express"
import {GetAllUsers,GetAvailableMembers,UpdateUserProfile} from "../controllers/UserController"
import { ProtectRoute } from "../middleware/ProtectRoute";
import { upload } from "../middleware/Multer";
export const userRouter= Router();
userRouter.get("/allusers",ProtectRoute,GetAllUsers)
userRouter.patch("/update",ProtectRoute,upload.single("image"),UpdateUserProfile)
userRouter.get("/available/:cid",ProtectRoute,GetAvailableMembers);