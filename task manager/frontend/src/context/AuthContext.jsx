import { createContext , useState , useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({children}) {
    const [token , setToken] = useState(null);

    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        if(savedToken) {
            setToken(savedToken);
        }
    } , []);

    const Login = (newToken) => {
        localStorage.setItem("token" , newToken);
        setToken(newToken);
    }
    const Logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    }

    return(
        <AuthContext.Provider 
        value = {
            {token , Login , Logout , isAuthenticated: !!token}
        }
        >
            {children}
        </AuthContext.Provider>
    );
}