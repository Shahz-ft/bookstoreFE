import { faFacebook, faInstagram, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";



const Header = () => {


  const [isToken,setIsToken] = useState(false)
  const [userDP,setUserDp] = useState('')

  const navigate = useNavigate()

  useEffect(()=>{
    {
        let token = localStorage.getItem('token')
        let userData = JSON.parse(localStorage.getItem('user'))
        if(token && userData){
          setIsToken(true)
          setUserDp(userData.profilePic)
        }else{
          setIsToken(false)
          setUserDp('')
        }
    }
  },[isToken])


  const handleLogout = ()=>{
    localStorage.clear()
    setIsToken(false)
    setUserDp('')
    navigate('/')
  }

  return (
    <>
      <div className="flex justify-between items-center p-3">
        <img className="w-12" src="https://openclipart.org/image/800px/svg_to_png/275692/1489798288.png" alt="" />
        <h1 className="text-3xl font-bold ms-27">BOOK STORE</h1>
        <div className="flex items-center gap-3 ">
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faFacebook} />
          {
            isToken ? 
              <Dropdown inline
               label={
                userDP.length>0? <img className="w-10 rounded-full" src={userDP} alt=""/> : <img className="w-10 rounded-full" src="https://static.vecteezy.com/system/resources/previews/047/848/782/non_2x/user-profile-sign-on-white-background-vector.jpg" alt=""/>
              } dismissOnClick={false}>
            <DropdownItem><Link to={'/profile'}>Profile</Link></DropdownItem>
            <DropdownItem onClick={handleLogout}>Log out</DropdownItem>
          </Dropdown> :
           <Link to={'/login'}  className="text-black border-2 rounded p-2 ">
            <FontAwesomeIcon icon={faUser} />
          Login
        </Link>
          }

        
          
        </div>
        
      </div>

      <div className="bg-gray-900 flex justify-center gap-9 p-3 text-white text-lg">
        <Link to={'/'}>Home</Link>
        <Link to={'/books'}>Books</Link>
        <Link to={'/career'}>Careers</Link>
        <Link to={'/contact'}>Contact</Link>

      </div>
    </>
  );
};

export default Header;
