import { Router } from "express";
import { cancelappoiments, getallappoiments, getallappoinmetnsbyid, schedule } from "../controllers/appoimentscontrollers";

const appoinmnetsRouter  =Router();


appoinmnetsRouter.get("/",getallappoiments)

appoinmnetsRouter.get("/:id",getallappoinmetnsbyid)

appoinmnetsRouter.post("/schedule",schedule)

appoinmnetsRouter.put("/cancel/:id",cancelappoiments)







export default appoinmnetsRouter;


