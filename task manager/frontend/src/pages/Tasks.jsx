import { useEffect ,useState } from "react";
import api from "../api/axios";

export default function Tasks(){
    const [tasks , setTasks] = useState([]);

    useEffect(() => {
        api.get("/tasks")
        .then(res => setTasks(res.data))
        .catch(err => console.error(err.response?.data))
    } , []);

    return(
        <>
        <h2>My tasks</h2>
        {tasks.length === 0 && <p>No tasks found</p>}
        {tasks.map(task => (
            <p key={task._id}>{task.title}</p>
        ))}
        </>
    );
}