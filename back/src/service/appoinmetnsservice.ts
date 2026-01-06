import { AppoinmentsRespository, userRespository } from "../config/datasource";
import Iappoinmentsdto from "../dtos/appoinmentsdto";
import Appoinment from "../ENTITIES/appoinments";
import User from "../ENTITIES/user";





export const getallappoinmentsservice=async():Promise<Appoinment[]>=>{
    const appoinments: Appoinment[]=await AppoinmentsRespository.find();
    return appoinments

}




export const  getappoinmentsbyidservice = async (id:number):Promise<Appoinment>=>{
const foundappoinments : Appoinment|null = await AppoinmentsRespository.findOne({
    where: { id },  // Condición de búsqueda directa
    relations: ["user"]  // Relación de usuario que tiene el turno
});
if(!foundappoinments)throw Error("turno no fue encontrado ");
return foundappoinments;

}

export const createappoinmetsservice= async(createappoinmetsdto:Iappoinmentsdto)=>{

    const newappoinments:Appoinment = await AppoinmentsRespository.create(createappoinmetsdto)
    const user:User =await userRespository.findOneBy({id:createappoinmetsdto.userID})

    if (!user) {
        throw new Error("Usuario no encontrado");
    }
    newappoinments.user=user;
    await AppoinmentsRespository.save(newappoinments)
    
    return newappoinments

}


export const cancelappoinmentsservice =async (id:number)=>{
    const foundappoinments : Appoinment|null = await AppoinmentsRespository.findOneBy({id})
    if (foundappoinments)throw Error("turno inexistente")
        foundappoinments.status = "Cancelled";
    await AppoinmentsRespository.save(foundappoinments)
    return foundappoinments


}