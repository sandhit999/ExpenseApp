import { useEffect, useReducer } from "react";
import UserContext from "../context/UserContext";
// import UserReducer from "../reducers/UserReducer";
import axios from "../config/axios";
import { useNavigate } from "react-router-dom";

import { fetchUserCategories } from "../slices/category-slice";
import { fetchUserExpenses } from "../slices/expense-slice";
import { useDispatch } from "react-redux";

const UserReducer = (state, action)=>{
    switch(action.type){
        case "LOGIN" :{
            return{...state, isLoggedIn: true, user: action.payload, serverErrors:""}
        }
        case "LOGOUT" : {
            return{...state, isLoggedIn: false}
        }
        case "SERVER_ERROR" :{
            return{...state, serverErrors: action.payload}
        }
        default:{
            return {...state}
        }
    }
}

export default function AuthProvider(props) {
  const Navigate = useNavigate();
  const dispatch = useDispatch()
  const [userState, userDispatch] = useReducer(UserReducer, {
    user: null,
    isLoggedIn: false,
    serverErrors: ''
  });

  const handleRegister = async (formData, resetForm) => {
    try {
      const response = await axios.post(`/users/register`, formData);
      console.log(response.data);
      resetForm();
      alert("Registration Successfull")
      Navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogin = async (formData, resetForm) => {
    try{
        const response = await axios.post(`/users/login`, formData)
        localStorage.setItem("token", response.data.token)
        const userResponse = await axios.get(`/users/account`, {headers: {Authorization: localStorage.getItem("token")}})
        console.log("userDataa",userResponse.data);
        resetForm()
        alert("successfully logged in")
        userDispatch({type: "LOGIN", payload: userResponse.data})
        dispatch(fetchUserCategories())
        dispatch(fetchUserExpenses())
        Navigate("/dashboard")
    }catch(err){
        console.log( err.response.data.error);
        userDispatch({type: "SERVER_ERROR", payload: err.response.data.error})
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    userDispatch({type: "LOGOUT"})
    Navigate("/login")
  }

  useEffect(()=>{
    const fetchUser = async () => {
        try{
            const response = await axios.get(`/users/account`, {headers : {Authorization : localStorage.getItem("token")}})
        userDispatch({type: "LOGIN", payload: response.data})
        } catch(err){
            alert(err.message)
        }
    }
    fetchUser()
  },[])

  return (
    <div>
      <UserContext.Provider value={{ ...userState, handleRegister, handleLogin,  handleLogout, userDispatch }}>
        {props.children}
      </UserContext.Provider>
    </div>
  );
}
