import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import axios from "axios";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();  
    const handleLogin = async (e) => {
        e.preventDefault();

        const user = {
            username: username,
            password: password,
            role:role
        };

        try {
            const response = await axios.post("http://localhost:8081/user/login", user);
            const token = response.data.token; 
            const role=response.data.role;

         
            localStorage.setItem("token", token);
             localStorage.setItem("role", role);
      

            setMessage("Login successful!");
            if(role=="ROLE_USER"){
                    navigate("/admin-dashboard"); 
            }else if(role=="ROLE_EMPLOYEE"){
                navigate("/emp-dashboard");
            }
             

        } catch (error) {
            if (error.response) {
                setMessage("Error: " + error.response.data);
            } else {
                setMessage("Network error: " + error.message);
            }
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                 <div>
             <label htmlFor="role">Select role : </label>
            <select id="role" onChange={(e) => setRole(e.target.value) }>
                <option value=""></option>
                <option value="USER">User</option>
                <option value="EMPLOYEE">Employee</option>
            </select>
            </div>
                <button type="submit">Login</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default Login;
