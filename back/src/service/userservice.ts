import { promises } from "dns";
import Iuser from "../interfaces/Iuser";
import { error } from "console";
import Iuserdto from "../dtos/userdto";
import Icredential from "../interfaces/Icredential";
import { createCredentialservice } from "./credentialservice";
import User from "../ENTITIES/user";
import { userRespository } from "../config/datasource";
import Credential from "../ENTITIES/credentials";



export const getalluserservice=async():Promise<User[]>=>{
    const users :User[]= await userRespository.find();
    return users

}




export const  getuserbyidservice = async (id:number):Promise<User>=>{
const founduser : User|null = await userRespository.findOne({where:{id}, relations:["appoinments"]})
if(!founduser)throw Error("usuario no fue encontrado ");
return founduser

}


export const  createuserservice = async (createuserdto:Iuserdto):Promise<User>=>{

    const newCredential :Credential =await  createCredentialservice({
        username:createuserdto.username,
        password:createuserdto.password
    })
    const newUser : User =await userRespository.create(createuserdto)
    newUser.credential=newCredential;
    await userRespository.save(newUser)
    return newUser

    }
