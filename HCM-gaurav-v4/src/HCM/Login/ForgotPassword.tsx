import { useState } from "react";
import axios from "axios";
import { Button, Input } from "antd";
import { ChromeBackIcon } from "@fluentui/react-icons-mdl2";
import { useNavigate } from "react-router-dom";
import { SuccessAlert, WarningAlert } from "../../Shared/Reusable Funcations/ReusableFuncation";
const UrlForgotPassword = '';
const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const handleForgotPassword = async () => {
        if (!email.includes("@")) {
            WarningAlert("Please enter a valid email address", "forgetPassword", null, true);
            return;
        }
        try {
            setLoading(true);
            const res = await axios.post(`${UrlForgotPassword}`, { email });
            if (res?.status === 200) {
                await SuccessAlert("Reset link sent to your email if account exists", "forgetPassword", null, true, true);
                navigate("/login");
            }
        } catch (err: any) {
            await WarningAlert(err?.response?.data?.error?.message || "Something went wrong", "forgetPassword", null, true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen" id="forgetPassword">
            <div className="max-w-md w-full p-6 bg-white shadow-lg rounded">
                <div className="flex justify-end">
                    <ChromeBackIcon className="primarytext cursor-pointer text-[20px]" onClick={() => navigate("/login")} />
                </div>
                <h2 className="text-2xl font-semibold mb-4 text-center">Forgot Password</h2>
                <div className="mb-3">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <Input
                        type="email"
                        className="w-full border px-3 py-2 mb-4"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <Button
                    type="primary"
                    className="w-full my-2"
                    onClick={handleForgotPassword}
                    loading={loading}
                >
                    Send Reset Link
                </Button>
            </div>
        </div>
    );
};

export default ForgotPassword;
