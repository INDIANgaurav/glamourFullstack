import React, { useContext, useEffect, useState } from 'react'
import { CloseOutlined, EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { GoToDashboardIcon, HomeIcon, SettingsIcon, } from "@fluentui/react-icons-mdl2";
import { RxHamburgerMenu } from "react-icons/rx";
import { Link, useLocation } from "react-router-dom";
import { Context } from '../Context/Context';
import { TbSettings, TbUsers } from "react-icons/tb";

const Sidebar = ({ isBootomBar }: { isBootomBar: boolean }) => {
  const { focusMode, setFocusMode, userInformation } = useContext(Context);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<any>([]);
  const location = useLocation();
  const LM365Sidebar = [
    { name: "Home", link: "/LM365", link2: "/LM365", icon: HomeIcon },
    ...(userInformation?.role === "ADMIN" ? [
      { name: "Dashboard", link: "/LM365/dashboard", icon: GoToDashboardIcon, },
      { name: "Settings", link: "/LM365/settings", icon: SettingsIcon },
    ] : [])
  ];

  const MasterSidebar = [
    { name: "Users", link: "/", link2: "/LM365", icon: TbUsers },
    { name: "Setting", link: "/settings" , icon: TbSettings },
  ];

  const handleMenuClick = () => {
    setOpen(!open);
  };

  useEffect(() => {
    if (userInformation?.role === "MASTER") {
      setMenu(MasterSidebar);
    } else {
      setMenu(LM365Sidebar);
    }
  }, [])
  return (
    <>
      <section className={`min-h-full hidden ${isBootomBar ? "hidden md:hidden" : "md:flex"}`}>
        <div className={`primary ${open ? "w-40" : "w-11"} !duration-500 text-white flex-col min-h-full flex-shrink-0`}>
          {open ? (
            <div className="p-2 gap-2 grid !duration-200">
              <div className="text-center text-[18px] font-semibold Tellipsis">
                Leave Manager
              </div>
              <div className="grid items-center justify-end font-semibold">
                <CloseOutlined
                  size={10}
                  className="cursor-pointer !text-[12px]"
                  onClick={handleMenuClick}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center h-[44px] pl-3">
              <RxHamburgerMenu
                className="cursor-pointer text-[18px]"
                onClick={handleMenuClick}
              />
            </div>
          )}

          {menu.map((menu: any, i: any) => (
            <div key={i} className="relative group">
              <Link to={menu?.link} key={i}>
                <div
                  title={menu.name}
                  className={`${(location.pathname === menu?.link ||
                    location.pathname === menu?.link2) &&
                    "Navbaractivecolor"
                    } group flex items-center pl-3 gap-2 h-[44px] primaryhover rounded-sm text-[14px] font-semibold`}
                >
                  <div>
                    {React.createElement(menu.icon, { className: "text-[18px]", })}
                  </div>
                  <span
                    style={{ transitionDelay: `${i <= 3 ? i : 3}00ms` }}
                    className={`${!open
                      ? "opacity-0 translate-x-10  overflow-hidden" : ""} whitespace-pre text-ellipsis !duration-500 overflow-hidden `}
                  >
                    {menu.name}{" "}
                  </span>
                </div>
              </Link>

              {menu.children && (
                <div className="z-10 absolute left-full top-0 hidden group-hover:block rounded-sm shadow-md w-[130px] primary">
                  {menu.children.map((child: any, j: any) => (
                    <span
                      key={j}
                      className="p-2 text-white rounded-sm primaryhover flex items-center gap-2 cursor-pointer text-[14px]"
                      onClick={() => { }}
                    >
                      {child.icon ? React.createElement(child.icon) : null}{" "}
                      {child.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div
            title="Focus Mode"
            className={`group flex items-center pl-3 gap-2 h-[44px] primaryhover rounded-sm text-[14px] font-semibold cursor-pointer`}
            onClick={() => {
              setFocusMode(!focusMode);
              localStorage.setItem("focusMode", !focusMode ? "true" : "false");
            }}
          >
            {focusMode ?
              <EyeInvisibleOutlined className="text-[18px]" />
              :
              <EyeOutlined className="text-[18px]" />
            }
            <span
              style={{ transitionDelay: `00ms` }}
              className={`${!open ? "opacity-0 translate-x-10  overflow-hidden" : ""} whitespace-pre text-ellipsis !duration-500 overflow-hidden `}
            >
              Focus Mode
            </span>
          </div>
        </div>
      </section>
      {/* <section className={`fixed bottom-0 left-0 right-0 w-full h-16 primary z-10 ${isBootomBar ? "visible md:hidden" : "hidden"}`}>
        <div>
          mobilde bootam bar
        </div>
      </section> */}
    </>
  )
}

export default Sidebar
