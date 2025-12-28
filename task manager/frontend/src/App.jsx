import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { BrowserRouter , Route , Routes } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Tasks from "./pages/Tasks";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App(){
  const {isAuthenticated , Logout} = useContext(AuthContext);
  return(
    <BrowserRouter>
    <div>
<h1>Task Manager</h1>
 {isAuthenticated && <button onClick={Logout}>Logout</button>}
 <Routes>
  <Route path="/Register" element={<Register />} />
  <Route path="/Login" element={<Login />} />
  <Route path="/Tasks" element={
    <ProtectedRoute>
    <Tasks />
    </ProtectedRoute>} />
 </Routes>
    </div>
      </BrowserRouter>

  )
}