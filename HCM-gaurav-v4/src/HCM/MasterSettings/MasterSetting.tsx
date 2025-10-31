import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { TeamworkIcon } from "@fluentui/react-icons-mdl2";
import { useContext, useState } from "react";
import { Context } from "../Context/Context";
import { RDrawer } from "windly";
import { PeopleAddIcon } from "@fluentui/react-icons-mdl2";
import Licensing from "./Licensing";
const MasterSetting = () => {
  const { userInformation } = useContext(Context);
  const [searchQuery, setSearchQuery] = useState("");
  const [openKey, setOpenKey] = useState<{ key: string; title: string; width: string | number; }>({ key: "", title: "", width: "" });
  const handleSearchChange = (e: any) => {
    setSearchQuery(e.target.value.toLowerCase());
  };
  const filterSettings = (settings: any) => {
    return settings.filter((setting: any) =>
      setting.name.toLowerCase().includes(searchQuery)
    );
  };
  const openPanle = ({ key, title = "", width = "800", }: { key: string; title?: string; width?: string | number; }) => {
    setOpenKey({ key: key, title: title ? title : key, width: width });
  };
  const closePanle = () => {
    setOpenKey({ key: "", title: "", width: "" });
  };

  const AllSettings = [
    [
      {
        title: "Administration",
        settings: [
          {
            name: "Licensing",
            icon: <TeamworkIcon />,
            onClick: () => openPanle({ key: "Licensing" }),
          },
        ],
      },
    ],
    userInformation?.role == "ADMIN"
      ? [
        {
          title: "Users, Roles and Permissions",
          settings: [
            {
              name: "Add/Edit Users",
              icon: <PeopleAddIcon />,
              onClick: () =>
                openPanle({
                  key: "AdminUsers",
                  title: "Add/Edit Users",
                  width: "100%",
                }),
            },
          ],
        },
      ]
      : [],
  ];

  return (
    <>
      <div className="text-[14px] w-full px-4">
        <div className="p-5 w-full flex items-center justify-center">
          <Input
            prefix={<SearchOutlined className="primarytext mr-[2px]" />}
            placeholder="Search human capital management Settings"
            className="!w-[90%] sm:!w-[50%]"
            onChange={handleSearchChange}
            allowClear
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 px-1">
          {AllSettings?.map((items: any, idx) => (
            <div className="flex flex-col gap-4 w-full" key={`${items?.title} ${idx}`}>
              {items?.map(({ title, settings }: any) => (
                <div key={title} className="PanleBGcolor w-full rounded-sm flex flex-col">
                  <div className="pl-[10px] pb-[5px] font-semibold pt-2 primarytext border-b border-gray-300">
                    {title}
                  </div>
                  <div className="pl-1 pb-[10px]">
                    {filterSettings(settings).map(
                      ({ name, icon, onClick, idx }: any) => (
                        <div key={title + name + idx} className="flex items-center gap-[5px] p-[10px] pb-0 cursor-pointer" onClick={onClick}>
                          <span className="primarytext flex items-center">
                            {icon}
                          </span>
                          <span className="text-[#333]">{name}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <RDrawer
        title={openKey?.title}
        open={["AdminUsers", "Licensing"]?.includes(openKey?.key)}
        closePanle={closePanle}
        drawerId="SettingsDrawer"
        size={openKey?.width || "600px"}
      >
        {openKey?.key === "Licensing" && <Licensing />}
      </RDrawer>
    </>
  );
};

export default MasterSetting;
