import { Button, Card, Input } from "antd";
import Link from "antd/es/typography/Link";
import React, { useEffect, useState } from "react";
import { patchData, postData } from "../../../Shared/ReusableCalls/ReusableCalls";
import { SuccessAlert, WarningAlert } from "../../../Shared/Reusable Funcations/ReusableFuncation";
import { UrlUsers } from "../../../Shared/Constants/constants";
import { RDrawer, RForm } from "windly";
const subRoles = ['HR', "MANAGER", "USER"];
const AddUsers = ({ open, onClose, getUsers, manager, departments }: any) => {
    const [loading, setloading] = React.useState(false);
    const [showOtp, setShowOtp] = useState(false);
    const [otp, setOtp] = useState("");
    const [email, setEmail] = useState("");
    const gmailUrl = `https://mail.google.com/mail`;
    const [userId, setUserId] = useState("");
    const addAdminFormConfig = [
        {
            name: "email", label: "Employee Email", type: "text", required: true,
            rules: [
                { type: "email", message: "The input is not valid E-mail!" },
                { required: true, message: "Please input your E-mail!" }
            ]
        },
        { name: "fullName", label: "Employee Full Name", type: "text", required: true, rules: [{ required: true, message: "Please enter employee name" }] },
        {
            name: "subRole", label: "Role", type: "dropdown", required: true, rules: [{ required: true, message: "Please enter sub role" }],
            options: subRoles.map((role: string) => ({ value: role, label: role }))
        },
        {
            name: "employeeManagerId", label: "Employee Manager", type: "dropdown", required: true,
            rules: [{ required: true, message: "Please select employee manager" }], options: manager
        },
        {
            name: "department", label: "Employee Department", type: "dropdown", required: true, rules: [{ required: true, message: "Please select department" }],
            options: departments?.map((dep: { id: string, departmentName: string }) => ({ value: dep.id, label: dep.departmentName }))
        },
        { name: "joiningDate", label: "Employee Joining Date", type: "date", required: true, rules: [{ required: true, message: "Please select employee joining date" }] },
        { name: "employeeId", label: "Employee ID", type: "text", required: false },
        { name: "birthday", label: "Employee Birthday", type: "date", required: false, dateFormat: "MM/DD/YYYY" },
        {
            name: "personalMobile", label: "Employee Personal Mobile Number", type: "number", required: false,
            rules: [
                { required: false, message: "Please enter personal mobile number" },
                { pattern: /^\d{10}$/, message: "Please enter a valid 10-digit mobile number" }
            ]
        },
        {
            name: "personalEmail", label: "Employee Personal Email", type: "text", required: false,
            rules: [
                { type: "email", message: "The input is not valid E-mail!" },
                { required: false, message: "Please input your E-mail!" }
            ]
        },
        { name: "officeAddress", label: "Employee Office Address", type: "text", required: false },
        { name: "personalAddress", label: "Employee Personal Address", type: "text", required: false },
        { name: "jobTitle", label: "Employee Job Title", type: "text", required: false },
        { name: "designation", label: "Employee Designation", type: "text", required: false },
        { name: "aadhaarCard", label: "Employee Aadhaar Card", type: "text", required: false },
        { name: "panCard", label: "Employee Pan Card", type: "text", required: false },


        // { name: "domain", label: "Employee Domain", type: "text", required: false },
        // { name: "salaryAccountNumber", label: "Salary Account Number", type: "text", required: false },
        // { name: "salaryAccountIfsc", label: "Salary Account IFSC", type: "text", required: false },
        // { name: "salaryAccountBankName", label: "Salary Account Bank Name", type: "text", required: false },
        // { name: "salaryAccountBranch", label: "Salary Account Branch", type: "text", required: false },
        // { name: "salaryAccountHolderName", label: "Salary Account Holder Name", type: "text", required: false },
        // { name: "salaryAccountType", label: "Salary Account Type", type: "text", required: false },

        // { name: "salaryAccountBalance", label: "Salary Account Balance", type: "number", required: false },


        { name: "password", label: "Password", type: "password", required: true, rules: [{ required: true, message: "Please enter password" }, { min: 5, message: "Password must be at least 5 characters" }, { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{5,}$/, message: "Password must include at least one lowercase letter, one uppercase letter, and one number" }] },
    ];
    const handleaddadmin = async (value: any) => {
        setloading(true);
        const res = await postData(UrlUsers + '/signup', value, true);
        if (res.status == 201) {
            await SuccessAlert("Saved Successfully", "AddUsers");
            setloading(false);
            getUsers();
            setShowOtp(true);
            setUserId(res.data.userId);
        } else {
            WarningAlert(res, "AddUsers", null, true);
            setloading(false);
        }
    };
    const OtpVerify = async () => {
        setloading(true);
        const res = await patchData(UrlUsers + '/otp-verify', { email: email, OTP: otp, userId: userId }, true);
        if (res.status == 201) {
            await SuccessAlert("Verify Successfully", "AddUsers");
            onclose1();
            getUsers();
        } else {
            WarningAlert(res, "AddUsers", null, true);
        }
        setloading(false);
    };
    const onclose1 = () => {
        onClose();
        setloading(false);
        setEmail("");
        setOtp("");
        setShowOtp(false);
    };
    useEffect(() => {
        if (open) {
            setUserId("");
        }
    }, [open])
    return (
        <>
            <RDrawer
                title="Create a user master"
                open={open}
                closePanle={onclose1}
                loading={loading}
                drawerId="AddUsers"
                size={'900px'}
            >
                {showOtp ? (
                    <div className="flex justify-center ">
                        <Card
                            title={
                                <div>
                                    <span className="text-[20px]">
                                        OTP sent to
                                        <Link href={gmailUrl} target="_blank">
                                            {email}
                                        </Link>
                                    </span>
                                </div>
                            }
                            style={{ width: "100%" }}
                        >
                            <div className="flex items-center">
                                <span className="font-semibold text-[20px] mr-2">
                                    Enter OTP :
                                </span>
                                <Input.OTP
                                    typeof="number"
                                    length={6}
                                    onChange={(val) => setOtp(val)}
                                    value={otp}
                                />
                            </div>
                            <div className="flex justify-between mt-10">
                                <Button
                                    type="primary"
                                    loading={loading}
                                    onClick={OtpVerify}
                                >
                                    verify
                                </Button>
                                <Button onClick={onclose1}>
                                    skip
                                </Button>
                            </div>
                        </Card>
                    </div>
                ) : (
                    <RForm
                        formConfig={addAdminFormConfig}
                        onSubmit={handleaddadmin}
                        loading={loading}
                        RowItem={2}
                        buttonText="Submit"
                        buttonAlign="Left"
                    />
                )}
            </RDrawer>
        </>
    );
};

export default AddUsers;
