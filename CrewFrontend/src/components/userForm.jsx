import { useState } from "react";
import axios from 'axios';
import { redirect, useNavigate } from 'react-router-dom';



 function UserForm(){
  
  const[name,setName]=useState("");
  function onNameChange(e){
setName(e.target.value);
   }

    const[password,setPassword]=useState("");
  function onPasswordChange(e){
   
    setPassword(e.target.value);
   
   }
    const[role,setRole]=useState("");
  function onRoleChange(e){
      console.log(e.target.value);
setRole(e.target.value);

   }

   function handleSubmit(e){
    e.preventDefault();
    const user={
      username:name,
      password:password,
      role:role
    };
 
    axios.post("http://localhost:8081/api/user",user)
    .then(response=>{
      alert("Registration Successful!");
        

    })
  
    .catch(error=>{
      alert("Registraton failed!"+ "\n" +error);
   
    })

   }


    return(
     
        <div>
          <form onSubmit={handleSubmit}>
            <h2>Welcome To CrewBoard!</h2>
            <div>
            <label htmlFor="uname" >Username : </label>
            <input id="uname" placeholder="Enter your username"  onChange={onNameChange}></input>
            </div>
            <div>
             <label htmlFor="password">Password : </label>
            <input id="password" placeholder="Enter password" onChange={onPasswordChange}></input>
            </div>
            <div>
             <label htmlFor="role">Select role : </label>
            <select id="role" onChange={onRoleChange} >
                <option value=""></option>
                <option value="User">User</option>
                <option value="Employee">Employee</option>
            </select>
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
    )
}
export default UserForm;