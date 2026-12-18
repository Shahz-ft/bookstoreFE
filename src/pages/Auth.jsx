import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { Link, useNavigate} from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser, registerUser,googleLoginApi } from "../services/AllApis";
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";



const Auth = ({ isFromRegister }) => {
  const [user, setUser] = useState({
    userName: "",
    password: "",
    email: "",
  });

  const clearValue =()=>{
    setUser({
    userName: "",
    password: "",
    email: ""
    })
  }


  const navigate = useNavigate()
  const handleRegister = async () => {
    try {
      let apiResponse = await registerUser(user);
      if (apiResponse.status == 201) {
        toast.success("Successfully Registered");
         clearValue()
        navigate('/login')
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error('api call failed')
    }
  };


  const handleLogin = async()=>{
    try {

      let apiResponse = await loginUser(user)
      
      if(apiResponse.status==200){
        let token = apiResponse.data.token 
         let userData = JSON.stringify(apiResponse.data.user)
        localStorage.setItem('user',userData)
        localStorage.setItem('token',token)
      
        toast.success("Login Successfull")
        clearValue()
        if(apiResponse.data.user.userType == "admin"){
          navigate('/admin')
        }else{
          navigate('/')
        }

      }else{
        toast.error(apiResponse.response.data.message)
      }
      
    } catch (error) {
      console.log(error)
      toast.error('api called failed')
    }
  }

  const ongoogleLoginClick = async(data)=>{
    try {

       let payload ={
        userName : data.name,
        email : data.email,
        profilePic : data.picture
       }

      let apiResponse = await googleLoginApi(payload)
      if(apiResponse.status==200){
        let token = apiResponse.data.token 

        let userData = JSON.stringify(apiResponse.data.user)
        localStorage.setItem('user',userData)
        localStorage.setItem('token',token)
        toast.success("Login Successfull")
        clearValue()
        if(apiResponse.data.user.userType == "admin"){
          navigate('/admin')
        }else{
          navigate('/')
        }
      }else{
        toast.error(apiResponse.response.data.message)
      }
      
    } catch (error) {
      console.log(error)
      toast.error('api called failed')
    }
  }
  

  return (
    <>
      <div
        className="h-screen w-full bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1610072175216-df383b91b89d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')",
        }}
      >
        <h1 className="text-center text-3xl pt-18 pb-5  font-bold text-black">
          BOOK STORE
        </h1>

        <div className="bg-gray-900 max-w-md mx-auto  text-center ">
          <FontAwesomeIcon
            icon={faUser}
            className="text-white text-2xl  border rounded-full mt-9 py-6 px-5"
          />
          <h1 className="text-white text-3xl mt-5 mb-6">
            {" "}
            {isFromRegister ? "Register" : "Login"}
          </h1>
          {isFromRegister && (
            <input
              onChange={(e) => setUser({ ...user, userName: e.target.value })}
              value={user.userName}
              type="text"
              placeholder="Username"
              className="bg-white w-100 rounded ms-5 p-2 mb-5 me-5 "
            />
          )}
          <input
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            value={user.email}
            type="email"
            placeholder="Email Id"
            className="bg-white w-100 rounded ms-5 p-2 mb-5 me-5 "
          />{" "}
          <br />
          <input
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            value={user.password}
            type="password"
            placeholder="password"
            className="bg-white w-100 rounded ms-5 p-2 mb-1 me-5 "
          />
          <div className="flex justify-between mb-5 ">
            <p className="text-amber-400 text-xs ms-5">
              *Never share your password with others
            </p>
          </div>
          {isFromRegister ? (
            <button
              onClick={handleRegister}
              className="bg-green-800 rounded text-white py-3 px-45 mb-3"
            >
              Register
            </button>
          ) : (
            <button 
            onClick={handleLogin}
            className="bg-green-800 rounded text-white py-3 px-45 mb-3">
              Login
            </button>
          )}
          <p className="text-white">
            --------------------------- or -------------------------
          </p>
          <GoogleLogin
            onSuccess={credentialResponse => {
              console.log(credentialResponse);
                          
            const decoded = jwtDecode(credentialResponse.credential);
            console.log(decoded)
            ongoogleLoginClick(decoded)
            }}
            onError={() => {
              console.log('Login Failed');
            }}
          />;
          {isFromRegister ? (
            <p className="text-white mt-3 py-3  ">
              Are you Already a User ?{" "}
              <Link className="text-blue-400 underline" to={"/login"}>
                {" "}
                Login
              </Link>{" "}
            </p>
          ) : (
            <p className="text-white mt-3 py-3  ">
              Are you a New User ?{" "}
              <Link className="text-blue-400 underline" to={"/register"}>
                {" "}
                Register
              </Link>{" "}
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Auth;
