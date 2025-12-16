import React from "react";
import axios from "axios";
import { useRef } from "react";
axios.defaults.withCredentials = true;

const Signup = () => {
  const usernameRef = useRef()
  const passRef = useRef();

  const signup = async(e) => {
    e.preventDefault()
    const data={
      username: usernameRef.current.value,
      password: passRef.current.value,
    }
    const posting =await axios.post("http://localhost:8080/signup", data,{ withCredentials: true });
 
     usernameRef.current.value=""
      passRef.current.value=""

         alert(posting.data.message)
  };

  return (
    <div>
      <form>
        <label htmlFor="">Username</label>
        <input type="text" ref={usernameRef}/>
        <label htmlFor="">password</label>
        <input type="text" ref={passRef}/>
        <button onClick={(e)=>signup(e)}>login</button>
      </form>
    </div>
  );
};

export default Signup;
