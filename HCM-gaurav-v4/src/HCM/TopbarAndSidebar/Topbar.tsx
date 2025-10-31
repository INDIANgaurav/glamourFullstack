import { useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { QuestionCircleOutlined, } from "@ant-design/icons";
import { AiOutlineLogout } from "react-icons/ai";
import { DateTimeIcon } from '@fluentui/react-icons-mdl2';
import { ColorRegular, FolderPeopleRegular, QuestionRegular, SettingsRegular, } from "@fluentui/react-icons";
import { Avatar, Popconfirm, Tooltip } from "antd";
import { Context } from '../Context/Context';
import Cookies from 'js-cookie';
import { colorOptions, RDrawer, RModal, RxHamburgerMenu, ThemeChange } from 'windly';

const NAV_ITEMS = [
    { icon: <DateTimeIcon style={{ fontSize: 20 }} />, label: "LM365", path: "/LM365", name: "LM365", },
    { icon: <FolderPeopleRegular style={{ fontSize: 20 }} />, label: "Directory", path: "/Directory", name: "Directory" },
];
const Roles = ["ADMIN", "USER"];
const Topbar = () => {
    const { reload, setReload, userInformation, ResetContext } = useContext(Context);
    const navigate = useNavigate();
    const location = useLocation();
    const [openTheme, setOpenTheme] = useState<boolean>(false);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const theme = useState<string>(localStorage.getItem("theme")! || "#003b6b")[0];

    function handleLogout() {
        setTimeout(() => {
            Cookies.remove("HCM_User_Role");
            ResetContext();
            setReload(!reload);
            navigate("/");
        }, 1000);
    }

    return (
        <header className="h-[58px] flex items-center shadow-md primary px-2 md:px-5">
            <div className="flex items-center justify-center gap-2 cursor-pointer mb-1" title="Human Capital Management 365">
                <div className="md:hidden mt-1">
                    <RxHamburgerMenu className="cursor-pointer text-[24px] text-white" onClick={() => setDrawerVisible(true)} />
                </div>
                <span className="text-[32px] font-bold text-white" onClick={() => { navigate('/') }} >HCM365</span>
                {/* <img className="w-[28px] h-auto mt-1" src={} /> */}
            </div>
            <div className="flex items-center h-full w-full gap-10 justify-end">
                <div className="items-center justify-center h-full w-full hidden md:flex">
                    {Roles?.includes(userInformation?.role) && NAV_ITEMS.map(({ icon, label, path }) => {
                        return (
                            <Tooltip key={label} title={label}>
                                <div
                                    onClick={() => { navigate(path) }}
                                    className={`flex items-center px-4 text-white hover:text-gray-200 cursor-pointer py-4  ${location.pathname.includes(path) ? "Navbaractivecolor" : ""}`}
                                >
                                    {icon}
                                    <span className="text-md ml-1">{label}</span>
                                </div>
                            </Tooltip>
                        )
                    })}
                </div>
                <div className="flex items-center h-full gap-4">
                    {Roles?.includes(userInformation?.role) ?
                        <div className="hidden sm:flex items-center h-full gap-4">
                            <Tooltip title="Theme">
                                <ColorRegular
                                    onClick={() => setOpenTheme(true)}
                                    className="text-white text-2xl cursor-pointer"
                                />
                            </Tooltip>
                            <Tooltip title="Help">
                                <QuestionRegular
                                    onClick={() => window.open("mailto:anishbishnoi127@gmail.com")}
                                    className="text-white text-2xl cursor-pointer"
                                />
                            </Tooltip>
                            {userInformation?.role == "ADMIN" ?
                                <Tooltip title="Settings">
                                    <SettingsRegular
                                        className="text-white text-2xl cursor-pointer"
                                        onClick={() => navigate("/settings")}
                                    />
                                </Tooltip>
                                : null}
                        </div>
                        : null
                    }
                    <Popconfirm
                        title=""
                        description="Are you sure you want to logout"
                        icon={<QuestionCircleOutlined style={{ color: "red" }} />}
                        onConfirm={handleLogout}
                    >
                        <Tooltip title="Logout">
                            <AiOutlineLogout className="cursor-pointer text-2xl text-red-500" />
                        </Tooltip>
                    </Popconfirm>
                    <div className="flex items-center gap-3">
                        <Avatar style={{ backgroundColor: "#fde3cf", color: "#f56a00" }} className="!mt-0.5">
                            {userInformation ? userInformation?.role == "MASTER" ? "M" : userInformation?.fullName?.[0] : ""}
                        </Avatar>
                        <div className="text-white leading-tight hidden lg:block">
                            <p title={userInformation?.fullName} className="text-sm overflow-ellipsis whitespace-nowrap overflow-hidden max-w-64">
                                {userInformation ? userInformation?.role == "MASTER" ? "MASTER" : userInformation?.fullName : ""}
                            </p>
                            <p title={userInformation?.email} className="text-xs overflow-ellipsis whitespace-nowrap overflow-hidden max-w-64">
                                {userInformation ? userInformation?.email : ""}
                                {" "}
                                ({userInformation?.subRole ? userInformation?.subRole : userInformation?.role})
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <RModal
                isVisible={openTheme}
                onOk={() => { }}
                closePanle={() => setOpenTheme(false)}
                title={"Theme"}
                size={500}
                footer={false}
            >
                <div className="flex flex-wrap justify-center gap-2 md:flex-nowrap ">
                    {colorOptions?.map((color) => (
                        <div
                            key={color}
                            onClick={() => {
                                ThemeChange(color);
                                setReload(!reload);
                            }}
                            className={`w-10 h-10 rounded bg-[${color}] cursor-pointer transition-transform hover:scale-110 ${theme === color ? "ring-1 ring-black" : "ring-1 ring-gray-300"
                                }`}
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </RModal>
            <RDrawer
                title={
                    <span className="text-white text-[24px] font-bold">HCM365</span>
                }
                open={drawerVisible}
                size={"200"}
                closePanle={() => setDrawerVisible(false)}
                drawerId="drawer"
                position='left'
            >
                <div className="flex flex-col md:flex-row gap-2">
                    {Roles.includes(userInformation?.role) ?
                        <>
                            {NAV_ITEMS.map(({ icon, label, path }) => (
                                <div
                                    key={label}
                                    onClick={() => {
                                        navigate(path);
                                        setDrawerVisible(false);
                                    }}
                                    className={`flex items-center py-2 md:py-4 primarytext md:text-white hover:text-gray-200 cursor-pointer`}
                                >
                                    {icon}
                                    <span className="ml-2 text-black">{label}</span>
                                </div>
                            ))}
                            <div
                                className="flex items-center py-2 cursor-pointer hover:bg-gray-100"
                                onClick={() => {
                                    setOpenTheme(true);
                                    setDrawerVisible(false);
                                }}
                            >
                                <ColorRegular className="text-xl primarytext" />
                                <span className="ml-2 text-black">Theme</span>
                            </div>
                            <div
                                className="flex items-center py-2 cursor-pointer hover:bg-gray-100"
                                onClick={() => window.open("mailto:anishbishnoi127@gmail.com")}
                            >
                                <QuestionRegular className="text-xl primarytext" />
                                <span className="ml-2 text-black">Help</span>
                            </div>
                            {userInformation?.role == "ADMIN" ?
                                <div
                                    className="flex items-center py-2 cursor-pointer hover:bg-gray-100"
                                    onClick={() => {
                                        navigate("/settings");
                                        setDrawerVisible(false);
                                    }}
                                >
                                    <SettingsRegular className="text-xl primarytext" />
                                    <span className="ml-2 text-black">Settings</span>
                                </div>
                                : null}
                        </>
                        : null
                    }
                </div>
            </RDrawer>
        </header >
    );
}

export default Topbar
