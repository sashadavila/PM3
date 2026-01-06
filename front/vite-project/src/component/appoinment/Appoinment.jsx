import axios from "axios";
import React from "react";
import { useUser } from "../../context/Usercontext";

const Appoinment = ({id, date, time, description, status }) => {
    const {userappoinments,setuserappoinments}=useUser();

    

    const cancelappoinment = async ()=>{
        try {
            await axios.put(`http://localhost:3000/appoinments/cancel/${id}`)
            const newappoinment = userappoinments.map(appoinment=>{
                if(appoinment.id === id){
                    return {...appoinment,status:"CANCELLED"}
                }
                return appoinment;
            })
            setuserappoinments(newappoinment)
            
        } catch (error) {
            console.error(error);
        }
    }





    return (

    

    <div>
    <h3>{date}</h3>
    <p>{time}</p>
    <p>{status}</p>
    <p>{description}</p>
    <button onClick={cancelappoinment} disabled={status==="CANCELLED"}>cancel</button>
    </div>
);
};

export default Appoinment;
