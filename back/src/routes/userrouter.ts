import { Router } from "express";
import { getallusers, getallusersbyid, loginuser, registeruser } from "../controllers/usercontroller";



const userRouter=Router();

userRouter.get("/",getallusers);

userRouter.get("/:id", getallusersbyid);

userRouter.post("/register",registeruser);

userRouter.post("/login",loginuser);




export default userRouter;