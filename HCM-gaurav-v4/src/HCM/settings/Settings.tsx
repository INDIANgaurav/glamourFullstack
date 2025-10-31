import { Input, Select } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import {
  ColorIcon,
  DateTime2Icon,
  TeamworkIcon,
} from "@fluentui/react-icons-mdl2";
import { useContext, useState } from "react";
import { Context } from "../../HCM/Context/Context";
import {
  colorOptions,
  dateFormats,
  RDrawer,
  RModal,
  ThemeChange,
} from "windly";
import { PeopleAddIcon } from "@fluentui/react-icons-mdl2";
import AdminUsers from "./Roles and Permissions/AdminUsers";
import Departments from "../../HCM/settings/Departments";
import { UrlSettings } from "../../Shared/Constants/constants";
import { putData } from "../../Shared/ReusableCalls/ReusableCalls";
import { SuccessAlert } from "../../Shared/Reusable Funcations/ReusableFuncation";
import Clients from "./Clients";
import Projects from "./Projects";
import AddProject from "./AddProject";
const Settings = () => {
  const { userInformation, settings, getSettings, setReload, reload } =
    useContext(Context);
  const [searchQuery, setSearchQuery] = useState("");
  const theme = useState<string>(
    localStorage.getItem("theme")! || "#003b6b"
  )[0];
  const [date, setDate] = useState("");
  const [openKey, setOpenKey] = useState<{
    key: string;
    title: string;
    width: string | number;
  }>({ key: "", title: "", width: "" });
  const handleSearchChange = (e: any) => {
    setSearchQuery(e.target.value.toLowerCase());
  };
  const filterSettings = (settings: any) => {
    return settings.filter((setting: any) =>
      setting.name.toLowerCase().includes(searchQuery)
    );
  };
  const openPanle = ({
    key,
    title = "",
    width = "600",
  }: {
    key: string;
    title?: string;
    width?: string | number;
  }) => {
    setOpenKey({ key: key, title: title ? title : key, width: width });
  };
  const closePanle = () => {
    setOpenKey({ key: "", title: "", width: "" });
  };

  const AllSettings = [
    [
      {
        title: "General",
        settings: [
          {
            name: "Theme",
            icon: <ColorIcon />,
            onClick: () => openPanle({ key: "Theme" }),
          },
          {
            name: "Date Format",
            icon: <DateTime2Icon />,
            onClick: () => openPanle({ key: "Date" }),
          },
        ],
      },
    ],
    [
      {
        title: "Administration",
        settings: [
          {
            name: "Departments",
            icon: <TeamworkIcon />,
            onClick: () => openPanle({ key: "Departments" }),
          },
          {
            name: "Clients",
            icon: <TeamworkIcon />,
            onClick: () =>
              openPanle({ key: "Clients", title: "Clients", width: "95%" }),
          },
          {
            name: "Projects",
            icon: <TeamworkIcon />,
            onClick: () =>
              openPanle({ key: "Projects", title: "Projects", width: "75%" }),
          },
          {
            name: "AddProject",
            icon: <TeamworkIcon />,
            onClick: () =>
              openPanle({ key: "AddProject", title: "Add Project", width: "75%" }),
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
            <div
              className="flex flex-col gap-4 w-full"
              key={`${items?.title} ${idx}`}
            >
              {items?.map(({ title, settings }: any) => (
                <div
                  key={title}
                  className="PanleBGcolor w-full rounded-sm flex flex-col"
                >
                  <div className="pl-[10px] pb-[5px] font-semibold pt-2 primarytext border-b border-gray-300">
                    {title}
                  </div>
                  <div className="pl-1 pb-[10px]">
                    {filterSettings(settings).map(
                      ({ name, icon, onClick, idx }: any) => (
                        <div
                          key={title + name + idx}
                          className="flex items-center gap-[5px] p-[10px] pb-0 cursor-pointer"
                          onClick={onClick}
                        >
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
        open={[
          "AnnualLeaveDates",
          "AdminUsers",
          "Departments",
          "Leaves",
          "WorkReport",
          "Clients",
          "Projects",
          "AddProject"
        ]?.includes(openKey?.key)}
        closePanle={closePanle}
        drawerId="SettingsDrawer"
        size={openKey?.width || "600px"}
      >
        {openKey?.key === "AdminUsers" && <AdminUsers />}
        {openKey?.key === "Departments" && <Departments />}
        {openKey?.key === "Clients" && <Clients />}
        {openKey?.key === "Projects" && <Projects />}
        {openKey?.key === "AddProject" && <AddProject />}
      </RDrawer>

      <RModal
        isVisible={["Date", "Theme"].includes(openKey?.key)}
        onOk={async () => {
          const response = await putData(
            UrlSettings,
            { dateFormat: date },
            false,
            true
          );
          if (response?.status == 201) {
            getSettings();
            await SuccessAlert("Date format updated successfully");
            closePanle();
          }
        }}
        closePanle={() => {
          closePanle();
          setTimeout(() => {
            setDate(settings?.dateFormat);
          }, 2000);
        }}
        title={openKey?.key === "Date" ? "Date Format" : "Theme"}
      >
        {openKey?.key === "Theme" ? (
          <div className="flex flex-wrap justify-center gap-2 md:flex-nowrap ">
            {colorOptions?.map((color) => (
              <div
                key={color}
                onClick={() => {
                  ThemeChange(color);
                  setReload(!reload);
                }}
                className={`w-10 h-10 rounded bg-[${color}] cursor-pointer transition-transform hover:scale-110 ${
                  theme === color ? "ring-1 ring-black" : "ring-1 ring-gray-300"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        ) : (
          <div className="flex gap-2 justify-center">
            <Select
              placeholder="Select a date format"
              onChange={(val) => setDate(val)}
              value={date}
              defaultValue={settings?.dateFormat}
              className="!w-full"
            >
              {dateFormats?.map((format, index) => (
                <Select.Option key={index} value={format}>
                  {format}
                </Select.Option>
              ))}
            </Select>
          </div>
        )}
      </RModal>
    </>
  );
};

export default Settings;
