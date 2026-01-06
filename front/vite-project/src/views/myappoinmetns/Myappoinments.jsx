import {  useEffect } from 'react'

import Appoinment from '../../component/appoinment/Appoinment'
import App from '../../App'
import axios from 'axios'
import { useUser } from '../../context/Usercontext'
import { useNavigate } from 'react-router-dom'
import Newappo from '../newappoiments/Newappo'

const Myappoinments = () => {

    
    const {user,userappoinments,setuserappoinments} =useUser();
    const navigate = useNavigate();
    
    
    const fetchdata = async ()=>{
        try {
            const response = await axios.get(`http://localhost:3000/users/${user.id}`)
            console.log("Appointments received:", response.data.appointments);
            setuserappoinments(response.data.appointments || [])
            
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        if (!user?.id) {
            navigate("/login");
        } else {
            fetchdata();
        }
    }, [user?.id]);


return (
    <>
    <div>
    {
        userappoinments.length ? (
            userappoinments.map((appoinment)=>{
                return(
                    <Appoinment 
                    key={appoinment.id}
                    date={appoinment.date}
                    time={appoinment.time} 
                    status={appoinment.status} 
                    description={appoinment.description}
                    id={appoinment.id}/>
                )

            })
        ):(
            <div>no tienes turnos todavia </div>
        )
    }
    
    </div>
    <Newappo></Newappo>
    </>
)
}

export default Myappoinments
