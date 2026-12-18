import React, { useEffect } from 'react'
import { Modal } from "flowbite-react";

import { Button,  ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { toast } from 'react-toastify';
import { updateProfile } from '../services/AllApis';

const EditProfile = () => {

   const [openModal, setOpenModal] = useState(false);

   const [preview, setPreview] = useState(null)

   const [userData,setUserData] = useState({
    userName : '',
    profilePic : '',
    bio : ''
   })

   const [currPswd,setCurrPswd] = useState()
   const [pswd,setPswd] = useState()

   useEffect(()=>{
    let user = localStorage.getItem('user')
    setUserData(JSON.parse(user))
    setPreview((JSON.parse(user)).profilePic)
   },[])

   const onImageChange=(file)=>{
    setPreview(URL.createObjectURL(file))

    setUserData({...userData,profilePic:file})
   }
   
   const onUpdateClick = async()=>{
    try {
      
      if(!currPswd=='' && !pswd==''){
        setUserData({...userData,currPswd:currPswd,pswd:pswd})
      }

      let apiResponse = await updateProfile(userData)
      console.log(apiResponse)

    } catch (error) {
      console.log(error)
      toast.error('something went wrong in the server')
    }
   }

  return (
     <>
      <button 
      onClick={()=>setOpenModal(true)}
      className="text-blue-600 border border-black-600  rounded p-3 hover:bg-blue-600 hover:text-white">
            <FontAwesomeIcon icon={faPenToSquare} /> Edit
          </button>
      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader className='bg-black'>Edit Profile</ModalHeader>
        <ModalBody className='bg-white'>
          <div className='text-center'>
            <label htmlFor="pic"> 

           <img className=' rounded-full w-40 mx-auto mb-5' src=  {preview ? preview :"https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o="} alt="" />

           <input onChange={(e)=>onImageChange(e.target.files[0])} type="file"  accept='image/*' id='pic' />
         </label>

          </div>
         
         
          <div className='flex flex-col gap-3  '>
             <input 
             onChange={(e) => setUserData({...userData,userData: e.target.value})}
             value={userData.userName}
              className='bg-white  mx-auto p-2 w-130 border rounded-md' type="text" placeholder='Name' />
          <input
          onChange={(e)=>setCurrPswd(e.target.value)}
           className='bg-white mx-auto p-2 w-130 border rounded-md' type="password" placeholder='Current password' />
          <input 
          onChange={(e)=>setPswd(e.target.value)}
           className='bg-white mx-auto p-2 w-130 border rounded-md' type="password" placeholder='New password' />
          <textarea 
          onChange={(e) => setUserData({...userData,bio: e.target.value})}
             value={userData.bio}
           className='bg-white mx-auto p-2 w-130 border rounded-md' name="" placeholder='Bookstore user' id=""></textarea>
          </div>
         
        </ModalBody>
        <ModalFooter className='bg-white flex justify-center' >
          <Button className='' onClick={onUpdateClick }>Update</Button>
          <Button color="alternative" onClick={() => setOpenModal(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  )
}

export default EditProfile
