import { DataSource } from "typeorm"
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USERNAME } from "./envs"
import Credential from "../ENTITIES/credentials"
import User from "../ENTITIES/user"
import Appoinment from "../ENTITIES/appoinments"


export const AppDataSource = new DataSource({
    type: "postgres",
    host:DB_HOST|| "localhost",
    port:DB_PORT|| 5432,
    username: DB_USERNAME|| "postgres",
    password: DB_PASSWORD||"sasha",
    database: DB_NAME||"pt24a",
    synchronize: true,
    logging: false,
    entities: [Credential, User,Appoinment],
    subscribers: [],
    migrations: [],
    dropSchema:false,
})



export const  userRespository = AppDataSource.getRepository(User)
export const  AppoinmentsRespository = AppDataSource.getRepository(Appoinment)
export const  CredentialRespository = AppDataSource.getRepository(Credential)