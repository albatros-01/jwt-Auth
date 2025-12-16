import React from "react";
import axios from "axios";
import { useRef } from "react";
axios.defaults.withCredentials = true;

const login = () => {
  const usernameRef = useRef()
  const passRef = useRef();

  const signin = async(e) => {
    e.preventDefault()
    const data= {
      username: usernameRef.current.value,
      password: passRef.current.value,
    }
    const posting =await axios.post("http://localhost:8080/signin",data);
    alert(posting.data.message)
     usernameRef.current.value=""
      passRef.current.value=""
  };

  return (
    <div>
      <form>
        <label htmlFor="">Username</label>
        <input type="text"  ref={usernameRef}/>
        <label htmlFor="">password</label>
        <input type="text" ref={passRef}/>
        <button onClick={(e)=>signin(e)}>login</button>
      </form>
    </div>
  );
};

export default login;
