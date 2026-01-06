import { Router } from "express";
import userRouter from "./UserRouter";
import appoinmnetsRouter from "./AppoinmentsRouter";


const indexRouter = Router()



indexRouter.use("/users",userRouter);
indexRouter.use("/appoinments",appoinmnetsRouter)


export default indexRouter;