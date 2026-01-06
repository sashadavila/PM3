import { Response, Request } from "express";

import { cancelappoinmentsservice, createappoinmetsservice, getallappoinmentsservice, getappoinmentsbyidservice } from "../service/appoinmetnsservice";

import Iappoinmentsdto from "../dtos/appoinmentsdto";
import Appoinment from "../ENTITIES/appoinments";




export const  getallappoiments =async (req:Request,res:Response)=>{
    try {
        const appoinments:Appoinment[]=await getallappoinmentsservice()
        res.status(200).json(appoinments)
        
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            res.status(400).json({ error: "Ocurrió un error desconocido" });
        }
    }
}

export const  getallappoinmetnsbyid =async (req:Request,res:Response)=>{
    try {
        const {id}=req.params;
        const appoinment:Appoinment=await getappoinmentsbyidservice(Number(id))
        res.status(200).json(appoinment)
        
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            res.status(400).json({ error: "Ocurrió un error desconocido" });
        }
    }}

export const  schedule =async (req:Request,res:Response)=>{
    try {

        const {date,time,status,description,userID}:Iappoinmentsdto = req.body;
    const appoinment: Appoinment= await createappoinmetsservice({date,time,status,description,userID});
        res.status(200).json(appoinment)
        
    } catch (error)  {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            res.status(400).json({ error: "Ocurrió un error desconocido" });
        }
    }
}

export const  cancelappoiments =async (req:Request,res:Response)=>{
    try {
        const {id}=req.params;
        const appoinment:Appoinment=await cancelappoinmentsservice(Number(id))
        res.status(200).json(appoinment)
        
    } catch (error)  {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            res.status(400).json({ error: "Ocurrió un error desconocido" });
        }
    }
}