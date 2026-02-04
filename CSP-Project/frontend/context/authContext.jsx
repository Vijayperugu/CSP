import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const Backend_URL = "http://localhost:8000";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    console.log(user)


    const userLogin = async (state, credential) => {
        try {
            const url = `${Backend_URL}/api/user/${state}`;
            const { data } = await axios.post(url, credential);
            if(data.success){
                setUser(data.user);
                localStorage.setItem("token", data.token)
                navigate('/')
                return true;
            }else{
                return false;
            }
        } catch (err) {
            console.log(err);
        }
    };
    const value={
        user,
        userLogin
    }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>

}