import { Response, Request } from "express";
import { createuserservice, getalluserservice, getuserbyidservice } from "../service/userservice";
import User from "../ENTITIES/user";
import { validatecredentialservice } from "../service/credentialservice";
import { userRespository } from "../config/datasource";


export const getallusers = async (req: Request, res: Response) => {
    try {
        const users: User[] = await getalluserservice();
        res.status(200).json(users)

    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            res.status(400).json({ error: "Ocurrió un error desconocido" });
        }
    }
}

export const getallusersbyid = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user: User = await getuserbyidservice(Number(id));
        res.status(200).json(user)
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            res.status(400).json({ error: "Ocurrió un error desconocido" });
        }
    }}

    export const registeruser = async (req: Request, res: Response) => {
        try {
            const { name, email, birthdate, nDni, username, password } = req.body;
            const user:User= await createuserservice({ name, email, birthdate, nDni, username, password });
            res.status(200).json(user)
        } catch  {
            if (Error instanceof Error) {
                res.status(400).json({ error: Error.message });
            } else {
                res.status(400).json({ error: "Ocurrió un error desconocido" });
            }
        }
    }

    export const loginuser = async (req: Request, res: Response) => {
        try {
            const {username,password}=req.body
            const credentials =await validatecredentialservice({username,password})
            const user =await userRespository.findOneBy({credential:{id:credentials.id}})

            res.status(200).json({user,login :true})
        } catch (error)  {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(400).json({ error: "Ocurrió un error desconocido" });
            }
        }
    }