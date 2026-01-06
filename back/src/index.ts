import { PORT } from "./config/envs";
import "reflect-metadata"
import server from "./sever";
import { AppDataSource } from "./config/datasource";


AppDataSource.initialize()
.then(res =>{
    console.log("database connected")
    
server.listen(PORT,()=>{
    console.log(" server escuchando  on port ",PORT)
})
})


