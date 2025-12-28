import { use, useEffect } from "react";
import api from "../api/axios";

export default function Test(){
    useEffect(() => {
        api.get("/tasks")
        .then(res => console.log(res.data))
        .catch(err => console.log(err.response?.data));
    } , []);

    return(
        <h2>Check console!</h2>
    )

}