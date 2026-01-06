import { error } from "console";
import Icredentialdto from "../dtos/credentialdto";
import Icredential from "../interfaces/Icredential";
import Credential from "../ENTITIES/credentials";
import { CredentialRespository } from "../config/datasource";





let credentialID:number=1;

export const createCredentialservice = async(credentialdto:Icredentialdto):Promise<Credential>=>{
    const newCredential: Credential =await CredentialRespository.create(credentialdto)
    await CredentialRespository.save(newCredential)
    
    return newCredential

}



export const validatecredentialservice = async(credentialdto: Icredentialdto)=>{


    const foundcredential: Credential|null =await CredentialRespository.findOneBy({username:credentialdto.username})

        if(foundcredential && foundcredential.password !== credentialdto.password){
            throw error ("credenciales incorrectas")
        }else{
            return foundcredential

        }

}



