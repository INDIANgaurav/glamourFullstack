import { Button, Card, Form, Input, Select, Space } from "antd";
import Link from "antd/es/typography/Link";
import React, { useEffect, useState } from "react";
import { UrlLicense, UrlUsers } from "../../Shared/Constants/constants";
import {
  getData,
  patchData,
  postData,
} from "../../Shared/ReusableCalls/ReusableCalls";
import {
  SuccessAlert,
  WarningAlert,
} from "../../Shared/Reusable Funcations/ReusableFuncation";
import { RDrawer } from "windly";
const AddAdmin = ({ open, onClose, showDetaillistData }: any) => {
  const [form] = Form.useForm();
  const [loading, setloading] = React.useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const gmailUrl = `https://mail.google.com/mail`;
  const [userId, setUserId] = useState("");
  const [licenseRoles, setLicenseRoles] = useState<any[]>([]);

  useEffect(() => {
    async function fetchRoles() {
      try {
        const res = await getData(UrlLicense);
        console.log(res);
        if (Array.isArray(res?.data)) {
          setLicenseRoles(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch license roles", err);
      }
    }
    fetchRoles();
  }, []);

  const handleaddadmin = async (value: any) => {
    const data = {
      ...value,
       licenseId: value.licenseId,
    };
 
    setloading(true);
    const res = await postData(UrlUsers + "/signup", data, true);
    if (res.status == 201) {
      await SuccessAlert("Saved Successfully", "AddAdmin");
      setloading(false);
      showDetaillistData();
      setShowOtp(true);
      setUserId(res.data.userId);
    } else {
      WarningAlert(res, "AddAdmin", null, true);
      setloading(false);
    }
  };
  const OtpVerify = async () => {
    setloading(true);
    const res = await patchData(
      UrlUsers + "/otp-verify",
      { email: email, OTP: otp, userId: userId },
      true
    );
    if (res.status == 201) {
      await SuccessAlert("Verify Successfully", "AddAdmin");
      onclose1();
      showDetaillistData();
    } else {
      WarningAlert(res, "AddAdmin", null, true);
    }
    setloading(false);
  };
  const onclose1 = () => {
    form.resetFields();
    onClose();
    setloading(false);
    setEmail("");
    setOtp("");
    setShowOtp(false);
  };
  useEffect(() => {
    if (open) {
      form.setFieldsValue({});
      setUserId("");
    }
  }, [open]);
  return (
    <>
      <RDrawer
        title="Create a new Admin"
        open={open}
        closePanle={onclose1}
        loading={loading}
        drawerId="AddAdmin"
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
                <Button type="primary" loading={loading} onClick={OtpVerify}>
                  verify
                </Button>
                <Button onClick={onclose1}>skip</Button>
              </div>
            </Card>
          </div>
        ) : (
          <Form
            form={form}
            layout="vertical"
            onFinish={(value) => handleaddadmin(value)}
            autoComplete="off"
          >
            <Form.Item
              name="fullName"
              label="Full Name"
              className="!mb-1"
              rules={[{ required: true, message: "Please enter user name" }]}
            >
              <Input placeholder="Please enter full name" />
            </Form.Item>
            <Form.Item
              name="email"
              label="Email"
              className="!mb-1"
              rules={[
                {
                  type: "email",
                  message: "The input is not valid E-mail!",
                },
                { required: true, message: "Please input your E-mail!" },
              ]}
            >
              <Input
                type="email"
                placeholder="Please enter Email"
                autoComplete="new-email"
                onChange={(val) => setEmail(val.target.value)}
              />
            </Form.Item>
            <Form.Item
              name="password"
              label="Password"
              className="!mb-1"
              rules={[
                { required: true, message: "Please enter password" },
                {
                  min: 5,
                  message: "Password must be at least 5 characters",
                },
                {
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{5,}$/,
                  message:
                    "Password must include at least one lowercase letter, one uppercase letter, and one number",
                },
              ]}
            >
              <Input.Password
                placeholder="Please enter Password"
                type="password"
                autoComplete="new-password"
              />
            </Form.Item>
            <Form.Item
              name="licenseId"
              label="License Id"
              className="!mb-1"
              rules={[
                { required: true, message: "Please select a license role" },
              ]}
            >
              <Select
                placeholder="Select License Role"
                allowClear
                showSearch
                optionFilterProp="children"
              >
                {licenseRoles.map((item) => (
                  console.log(item),
                  <Select.Option key={item.id} value={item.id}>
                    {item.metadata?.plan} ({item.licenseType})
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Space className="mt-2">
              <Button loading={loading} type="primary" htmlType="submit">
                Submit
              </Button>
              <Button onClick={onclose1}>Cancel</Button>
            </Space>
          </Form>
        )}
      </RDrawer>
    </>
  );
};

export default AddAdmin;
