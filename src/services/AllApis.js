import AxiosConfig from "./axiosConfig";
import { BASEURL } from "./baseURL";

const appendTokenWithMult = ()=>{
    let token = localStorage.getItem('token')

    let headers = {
        authorization: `Bearer ${token}`,
        'content-type': 'multipart/form-data'
    }
    return headers
}

const appendToken = ()=>{
    let token = localStorage.getItem('token')
    let headers = {
        authorization: `Bearer ${token}`,  
    }
    return headers
}


export const registerUser = async(reqBody)=>{
    return await AxiosConfig ('post',`${BASEURL}/register`,reqBody)
}

export const loginUser = async(reqBody)=>{
    return await AxiosConfig ('post',`${BASEURL}/login`,reqBody)
}

export const googleLoginApi = async(reqBody)=>{
    return await AxiosConfig ('post',`${BASEURL}/googleLogin`,reqBody)
}

export const updateProfile = async(reqBody)=>{
    return await AxiosConfig ('patch',`${BASEURL}/updateProfile`,reqBody,appendTokenWithMult())
}

export const addBook = async(reqBody)=>{
    return await AxiosConfig ('post',`${BASEURL}/addBook`,reqBody,appendTokenWithMult())
}

export const getAllBooks = async(search)=>{
    return await AxiosConfig ('get',`${BASEURL}/getAllBooks/?search=${search}`,"",appendToken())
}

export const getSingleBook = async(id)=>{
    return await AxiosConfig ('get',`${BASEURL}/${id}/getBook`,"",appendToken())
}

export const getLimitedBook = async()=>{
    return await AxiosConfig ('get',`${BASEURL}/getLimitedBook`,"")
}


export const buyBook = async(id)=>{
    return await AxiosConfig ('patch',`${BASEURL}/${id}/buyBook`,"",appendToken())
}

export const getUserBoughtBooks = async()=>{
  return await AxiosConfig('get',`${BASEURL}/getUserBoughtBooks`,"",appendToken())
}

export const getBookStatus = async()=>{
  return await AxiosConfig('get',`${BASEURL}/getBookStatus`,"",appendToken())
}

export const deleteBook = async(id)=>{
  return await AxiosConfig('delete',`${BASEURL}/${id}/deleteBook`,{},appendToken())
}

export const getAllUsers = async () => {
  return await AxiosConfig( 'get',`${BASEURL}/getAllUsers`, '',appendToken())
}

export const deleteUser = async(id)=>{
  return await AxiosConfig('delete',`${BASEURL}/${id}/deleteUser`,{},appendToken())
} 
