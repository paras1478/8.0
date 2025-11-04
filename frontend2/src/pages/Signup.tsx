import { useState } from "react";
import InputBox from "../components/InputBox";
import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import Button from "../components/Button";
import BottomWarning from "../components/BottomWarning";
import axios from "axios";

export const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const response = await axios.post("http://localhost:3000/api/v1/user/signup", {
        username: email,     
        firstName,
        lastName,
        password,
      });

      alert("Signup successful!");
      console.log("API Response:", response.data);
      localStorage.setItem("token", response.data.token); 
    } catch (err) {
      console.error(err);
      alert("Signup failed!");
    }
  };

  return (
    <div className="bg-slate-300 min-h-screen flex justify-center items-center">
    <div className="rounded-lg bg-white w-[380px] p-8 shadow-xl flex flex-col gap-4">
        <Heading label="Sign up" />
        <SubHeading label="Enter your information to create an account" />

        <InputBox 
        placeholder="Name" 
        label="First Name" 
        value={firstName}
          onChange={(e) => setFirstName(e.target.value)} />

        <InputBox
         placeholder="Kumar" 
         label="last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)} />

        <InputBox 
        placeholder="example@gmail.com" 
        label="Email" 
        type="email"
          value={email} 
          onChange={(e) => setEmail(e.target.value)} />

        <InputBox 
        placeholder="********" 
        label="Password" 
        type="password"
          value={password}
           onChange={(e) => setPassword(e.target.value)} />

        <div className="pt-4">
          <Button onClick={handleSignup} label="Sign up" />
        </div>

        <BottomWarning label="Already have an account?" to="/signin" />
      </div>
    </div>
  );
};

export default Signup;
