import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginSignup = () => {
  const [state, setState] = useState("Sign Up") 
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  })
  
  const navigate = useNavigate();

  const changeHandler = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const login = () => {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find((u) => u.email === formData.email && u.password === formData.password);
    
    if(user){
      localStorage.setItem('currentUser', JSON.stringify(user));
      alert("Login Successful ✅");
      navigate('/');
    } else {
      alert("Wrong Email or Password ❌");
    }
  }

  const signup = () => {
    if(!formData.username || !formData.email || !formData.password){
      alert("Please fill all fields");
      return;
    }
    
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find((u) => u.email === formData.email);
    
    if(userExists){
      alert("User already exists with this email");
      return;
    }
    
    users.push(formData);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(formData));
    alert("Signup Successful ✅");
    navigate('/');
  }

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" ? <input name='username' value={formData.username} onChange={changeHandler} type="text" placeholder='Your Name' /> : <></>}
          <input name='email' value={formData.email} onChange={changeHandler} type="email" placeholder='Email Address' />
          <input name='password' value={formData.password} onChange={changeHandler} type="password" placeholder='Password' />
        </div>
        <button onClick={() => {state === "Login" ? login() : signup()}}>Continue</button>
        {state === "Sign Up" 
          ? <p className="loginsignup-login">Already have an account? <span onClick={() => setState("Login")}>Login here</span></p>
          : <p className="loginsignup-login">Create an account? <span onClick={() => setState("Sign Up")}>Click here</span></p>
        }
      </div>

      <style>{`
        .loginsignup {
          width: 100%;
          min-height: 80vh;
          background: #fce3fe;
          padding-top: 100px;
          padding-bottom: 100px;
        }
        .loginsignup-container {
          width: 580px;
          background: white;
          margin: auto;
          padding: 40px 60px;
          box-shadow: 0px 0px 20px rgba(0,0,0,0.1);
        }
        .loginsignup-container h1 { margin: 20px 0px; }
        .loginsignup-fields {
          display: flex;
          flex-direction: column;
          gap: 29px;
          margin-top: 30px;
        }
        .loginsignup-fields input {
          height: 72px;
          width: 100%;
          padding-left: 20px;
          border: 1px solid #c9c9c9;
          outline: none;
          color: #5c5c5c;
          font-size: 18px;
        }
        .loginsignup-container button {
          width: 100%;
          height: 72px;
          color: white;
          background: #ff4141;
          margin-top: 30px;
          border: none;
          font-size: 24px;
          font-weight: 500;
          cursor: pointer;
        }
        .loginsignup-login {
          margin-top: 20px;
          color: #5c5c5c;
          font-size: 18px;
          font-weight: 500;
        }
        .loginsignup-login span {
          color: #ff4141;
          font-weight: 600;
          cursor: pointer;
        }
        @media(max-width:1280px){
          .loginsignup-container { width: auto; max-width: 500px; }
        }
        @media(max-width:800px){
          .loginsignup-container { padding: 20px 30px; }
          .loginsignup-container h1 { font-size: 24px; }
          .loginsignup-fields { margin-top: 20px; }
          .loginsignup-fields input { height: 50px; }
          .loginsignup-container button { height: 50px; font-size: 16px; }
        }
      `}</style>
    </div>
  )
}

export default LoginSignup