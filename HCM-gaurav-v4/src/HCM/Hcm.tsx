import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import HcmRoutes from "./Routes/HcmRoutes"
import { Context } from "./Context/Context";
import { ConfigProvider, Spin } from "antd";
import AlertProvider from "../Shared/Alert Message/AlertProvider";
import PublicRoutes from "./Routes/PublicRoutes";
import { ThemeChange } from "windly";
import { getData } from "../Shared/ReusableCalls/ReusableCalls";
import { UrlSettings } from "../Shared/Constants/constants";
const AllRoles = ["ADMIN", "USER", "MASTER"];
type SettingsType = {
    createdAt: string;
    dateFormat: string;
    id: string;
    timeFormat: string;
    updatedAt: string;
    userId: string;
};
const Hcm = () => {
    const color = localStorage?.getItem("theme");
    const [reload, setReload] = useState(false);
    const [focusMode, setFocusMode] = useState(false);
    const [loading, setLoading] = useState(true);
    const [userInformation, setuserInformation] = useState<any>({});
    const [settings, setSettings] = useState<SettingsType[]>([]);

    useEffect(() => {
        fetchRole();
        ThemeChange(color ? color : "#19577d");
        if (localStorage.getItem("focusMode") == "true") {
            setFocusMode(true);
        } else if (localStorage.getItem("focusMode") == "false") {
            setFocusMode(false);
        }
    }, [reload])

    const fetchRole = async () => {
        const storedRole = Cookies.get("HCM_User_Role");
        if (storedRole) {
            const parsedData = JSON.parse(storedRole);
            setuserInformation(parsedData);
            setLoading(false);
            getSettings();
        }
        setLoading(false);
    };

    const ResetContext = () => {
        setuserInformation({});
        localStorage.setItem("focusMode", "false");
        setFocusMode(false);
    };
    const getSettings = async () => {
        const res = await getData(UrlSettings);
        if (res?.statusCode === 200 && res?.data) {
            setSettings(res?.data)
        }
    }

    return (
        <AlertProvider>
            <ConfigProvider
                theme={{
                    token: {
                        colorPrimary: color ? color : "#19577d",
                        borderRadius: 1,
                        fontSize: 14,
                        fontFamily: `"Segoe UI", "Segoe UI Web (West European)", "Helvetica Neue", sans-serif`,
                    },
                }}
            >
                <Context.Provider
                    value={{ reload, setReload, focusMode, setFocusMode, userInformation, setuserInformation, ResetContext, settings, setSettings, getSettings }}
                >
                    {loading ? (
                        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                            <Spin size="large" spinning={loading} />
                        </div>
                    ) : (AllRoles.includes(userInformation?.role) ? <HcmRoutes /> : <PublicRoutes />)}
                </Context.Provider>
            </ConfigProvider>
        </AlertProvider >
    )
}

export default Hcm
