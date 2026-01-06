import React from 'react'
import style from './Nabvar.module.css'
import { Link } from 'react-router-dom'
import { useUser } from '../../context/Usercontext'

const Navbar = () => {
    const {user}=useUser();
    return (
    <nav className={style.navbarcontainer}>
        
        <p>bienvenido a cityback</p>

        {!user.name ?

        (
            <>
        <Link to={"/login"}>
        <p>login</p>
        </Link>


                <Link to={"/register"}>
                <p>register</p>
                </Link>
                </>
                
    ):(
        <Link to={"/myappoinments"}>
        <p>Appoinments</p>
        </Link>
    )}
    

        
    </nav>
    )
}

export default Navbar
