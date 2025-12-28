import api from "../api/axios";
import { useState } from "react";

export default function Register(){
   const [form , setform] = useState({
        name : "",
        email : "",
        password : ""
    })
    const handlechange = (e) =>{
        setform({
            ...form,
            [e.target.name] : e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            await api.post('/auth/register' , form);
            alert("registration Successful , now login");
        }catch(err){
            console.log(err.response?.data || "error");
        }
    };

    return(
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input 
            name="name"
            placeholder="Name"
            onChange={handlechange} 
            />
            <input 
            name="email"
            placeholder="Email"
            onChange={handlechange} 
            />
            <input 
            name="password"
            type="password"
            placeholder="Password"
            onChange={handlechange} 
            />

            <button type="submit">Submit form</button>
        </form>
    );
}