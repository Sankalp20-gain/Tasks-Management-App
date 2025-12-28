import api from "../api/axios";
import { useContext , useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Login(){
    const {Login} = useContext(AuthContext);
    const [form , setform] = useState({
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        setform({
            ...form,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            const res =await api.post('/auth/login' , form);
            Login(res.data.token);
            console.log("Login successful :" , res.data.token );
            alert("Login successful");
        }catch(err){
            console.log(err.response?.data || "error");
            alert(err.response?.data || "error");
        }
    };
    return(
        <form onSubmit={handleSubmit}>
            <input 
            name="email"
            placeholder="Email"
            onChange={handleChange}
            />   
            <input 
            name="password"
            placeholder="Password"
            onChange={handleChange}
            />   
            <button type="submit">Login</button>
        </form>
    );
}