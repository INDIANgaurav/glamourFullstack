import { Button } from "antd";
import axios from "axios";
import Cookies from "js-cookie";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../Context/Context";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa";
import { WarningAlert } from "../../Shared/Reusable Funcations/ReusableFuncation";
import { UrlUsers } from "../../Shared/Constants/constants";
const Login = () => {
  const { setuserInformation, setReload, reload } = React.useContext(Context);
  const [user, setUser] = useState({ emailS3: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setloading] = React.useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setloading(true);
      if (user.emailS3 != "" && user.password != "" && user.emailS3.includes("@")) {
        const response = await axios.post(UrlUsers + "/login", { email: user.emailS3, password: user.password });
        if (response?.status == 200) {
          Cookies.set("HCM_User_Role", JSON.stringify(response?.data), { expires: 1, });
          setuserInformation(response?.data);
          navigate("/");
          setReload(!reload);
        }
      } else {
        if (!user.emailS3.includes("@")) {
          WarningAlert("Not a valid Email.", "Login", null, true);
        } else {
          WarningAlert("Not a valid Email or password", "Login", null, true);
        }
      }
    } catch (error: any) {
      if (error?.response?.data?.error?.message) {
        WarningAlert(error?.response?.data?.error?.message, "Login", null, true);
      }
    }
    setloading(false);
  };
  const onChageHandler = (e: React.ChangeEvent<HTMLInputElement>) => setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const togglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };
  return (
    <>
      <div id="Login" className="flex justify-center align-middle min-h-screen items-center mx-2">
        <div className="h-[380px] relative mx-auto w-full max-w-md bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 sm:rounded-xl sm:px-10">
          <div className="w-full">
            <div className="text-center">
              <h1 className="text-3xl font-semibold text-gray-900">Sign in</h1>
              <p className="mt-2 text-gray-500">
                Sign in below to access your account
              </p>
            </div>
            <div className="mt-5">
              <form onSubmit={handleLogin} key={"HCMLogin"}>
                <div className="relative mt-6">
                  <input
                    key={"HCMLoginEmail"}
                    type="Email"
                    name="emailS3"
                    onChange={onChageHandler}
                    id="email"
                    placeholder="Email Address"
                    className="peer mt-3 w-full border-b-2 border-gray-300 px-0 py-1 placeholder:text-transparent focus:border-gray-500 focus:outline-none"
                  />
                  <label
                    htmlFor="email"
                    className="pointer-events-none absolute top-0 left-0 origin-left -translate-y-1/2 transform text-sm text-gray-800 opacity-75 transition-all duration-100 ease-in-out peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:pl-0 peer-focus:text-sm peer-focus:text-gray-800"
                  >
                    Email Address
                  </label>
                </div>
                <div className="relative mt-6">
                  <input
                    type={showPassword ? "text" : "password"}
                    onChange={onChageHandler}
                    name="password"
                    id="password"
                    placeholder="Password"
                    className="peer peer mt-1 w-full border-b-2 border-gray-300 px-0 py-1 placeholder:text-transparent focus:border-gray-500 focus:outline-none"
                    onKeyDown={handleKeyPress}
                  />
                  <label
                    htmlFor="password"
                    className="pointer-events-none absolute top-0 left-0 origin-left -translate-y-1/2 transform text-sm text-gray-800 opacity-75 transition-all duration-100 ease-in-out peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:pl-0 peer-focus:text-sm peer-focus:text-gray-800"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute top-0 right-0 mt-3 mr-4 text-sm text-gray-500 focus:outline-none"
                  >
                    {showPassword ? (
                      <MdOutlineRemoveRedEye size={20} />
                    ) : (
                      <FaRegEyeSlash size={20} />
                    )}
                  </button>
                </div>
                <p className="text-right mt-2">
                  <a onClick={() => navigate("/forgot-password")} className="text-blue-600 text-sm hover:underline cursor-pointer">
                    Forgot Password?
                  </a>
                </p>
                <div className="my-6">
                  <Button
                    loading={loading}
                    className="!w-full !rounded-sm !shadow-none !px-3 !focus:bg-gray-600 !focus:outline-none"
                    size="large"
                    type="primary"
                    onClick={handleLogin}
                  >
                    Sign in
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
