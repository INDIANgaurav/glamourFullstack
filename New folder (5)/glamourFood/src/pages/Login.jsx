import axios  from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux";
import { loginUser } from "../redux/slices/AuthSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await axios.post("https://glamourfoodappbackend.onrender.com/api/login", {
      email,
      password,
    });

    const data = await res.data;
    if (res.status === 200) {
      dispatch(loginUser);
      toast.success(data.message);
      navigate("/");
    }  
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleLogin}
        className="bg-white rounded-lg p-5 shadow-lg flex flex-col gap-3 w-[80vw] lg:w-[20vw] text-sm   "
      >
        <input
          type="email"
          name="email"
          id="email"
          className=" outline-none border rounded-md px-3 py-2 focus:border-green-300 text-gray-600   "
          autoComplete="off"
          placeholder="johndoe@gmail.com"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <input
          type="password"
          name="password"
          id="password"
          className=" outline-none border rounded-md px-3 py-2 focus:border-green-300 text-gray-600   "
          autoComplete="off"
          placeholder="*******"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        <Link
          to="/forgot-password"
          className=" text-xs text-gray-600 hover:underline cursor-pointer -mb-1 "
        >
          forgot password
        </Link>
        <button
          type="submit"
          className="outline-none border rounded-md px-3 py-2 text-white bg-green-500 hover:bg-green-300   "
        >
          Login
        </button>
        <p className="text-xs text-gray-600 flex gap-3 -mt-1">
          <span>or</span>
          <Link to="/signup" className="hover:text-green-600">
            Create your account
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
