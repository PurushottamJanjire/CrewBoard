import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("USER");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();

        const user = {
            username: username,
            password: password,
            role: role
        };

        try {
            const response = await axios.post("http://localhost:8081/user/signup", user);
            if (response.status == 201)
                alert("Sign up successful!");
            navigate("/login");

        } catch (error) {
            if (error.response) {
                setMessage("Error: " + error.response.data);
            } else {
                setMessage("Network error: " + error.message);
            }
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
        >
            <div className=" border border-secondary p-4 rounded-4 shadow bg-white" style={{ minWidth: "320px" }}>

                <h2 className="mb-4 text-center">Sign Up</h2>
                <form onSubmit={handleLogin}>
                    <div className="m-3">
                        <label className="form-label text-start " htmlFor="username">Enter Username: </label><br/>
                        <input
                            className="rounded-2"
                            type="text"
                            placeholder="Username"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div >

                    <div className="m-3">
                        <label className="form-label" htmlFor="password">Enter Username: </label><br/>
                        <input
                           className="rounded-2"
                            type="password"
                            placeholder="Password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                  

                        <div className="d-flex justify-content-center mt-4">
                            <button className="btn btn-outline-secondary m-2 " type="button" onClick={() => { navigate("/Login") }}>Login</button>
                            <button className="btn btn-outline-success m-2 " type="submit">Sign Up</button>
                        </div>


                  
                </form>
                {message && <p>{message}</p>}
            </div>
        </div>
    );
}
export default Signup;