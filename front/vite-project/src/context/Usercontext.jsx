import { createContext ,useContext, useState} from "react";


export const userContext =createContext({
    user:{},
    userappoinments:[],
    setuser:()=>{},
    setuserappoinments : ()=>{}

})

export const UserProvider  =({children})=>{
    const [user,setuser]= useState({});
    const [userappoinments,setuserappoinments]= useState([]);



    console.log (user, "usuario logeado")

    return(
        <userContext.Provider value ={{user, setuser,userappoinments,setuserappoinments}}>
            {children}

        </userContext.Provider>
    )
}


export const useUser =()=> useContext(userContext);