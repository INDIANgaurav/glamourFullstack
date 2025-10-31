import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { Button, message, Input } from "antd";
import { ChromeBackIcon } from "@fluentui/react-icons-mdl2";
import { useNavigate } from "react-router-dom";
import { SuccessAlert, WarningAlert } from "../../Shared/Reusable Funcations/ReusableFuncation";

const UrlResetPassword = '';
const ResetPassword = () => {
    const [params] = useSearchParams();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const token = params.get("token");
    const navigate = useNavigate();
    const handleReset = async () => {
        if (!token) return message.error("Invalid or missing token");
        if (!password || !confirmPassword || password !== confirmPassword) {
            WarningAlert("Passwords and confirm password must match", "resetPassword", null, true);
            return;
        }

        try {
            setLoading(true);
            await axios.post(`${UrlResetPassword}`, {
                token,
                password,
                confirmPassword,
            });
            await SuccessAlert("Password reset successfully. Please login.", "resetPassword", null, true, true);
            navigate("/login");
        } catch (err: any) {
            await WarningAlert(err?.response?.data?.error?.message || "Something went wrong", "resetPassword", null, true, true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen" id="resetPassword">
            <div className="max-w-md w-full p-6 bg-white shadow-lg rounded">
                <div className="flex justify-end">
                    <ChromeBackIcon className="primarytext cursor-pointer text-[20px]" onClick={() => navigate("/login")} />
                </div>
                <h2 className="text-2xl font-semibold mb-4 text-center">Reset Password</h2>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <Input.Password
                    type="password"
                    className="w-full border px-3 py-2 mb-4"
                    placeholder="New Password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                <Input.Password
                    type="password"
                    className="w-full border px-3 py-2 mb-4"
                    placeholder="Confirm New Password"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <Button
                    type="primary"
                    className="w-full my-2"
                    onClick={handleReset}
                    loading={loading}
                >
                    Change Password
                </Button>
            </div>
        </div>
    );
};

export default ResetPassword;
