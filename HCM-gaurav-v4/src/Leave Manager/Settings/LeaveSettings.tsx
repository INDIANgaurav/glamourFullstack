import { Input } from 'antd'
import { CalendarOutlined, SearchOutlined } from '@ant-design/icons';
import { CRMReportIcon, LeaveIcon, CalendarWorkWeekIcon, GoToDashboardIcon, ImportantIcon, CalendarReplyIcon, CalendarSettingsIcon } from '@fluentui/react-icons-mdl2';
import { useState } from 'react';
import { RDrawer } from 'windly';
import Leaves from './Leaves/Leaves';
import PublicHolidays from './General Settings/PublicHolidays';
const LeaveSettings = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openKey, setOpenKey] = useState<{ key: string; title: string; width: string | number }>({ key: "", title: "", width: "" });
  const handleSearchChange = (e: any) => {
    setSearchQuery(e.target.value.toLowerCase());
  };
  const filterSettings = (settings: any) => {
    return settings.filter((setting: any) => setting.name.toLowerCase().includes(searchQuery));
  };
  const openPanle = ({ key, title = "", width = "600", }: { key: string; title?: string; width?: string | number }) => {
    setOpenKey({ key: key, title: title ? title : key, width: width });
  }
  const closePanle = () => {
    setOpenKey({ key: "", title: "", width: "" });
  }

  const AllSettings = [
    [
      {
        title: "General",
        settings: [
          { name: "Annual Leave Dates", icon: <CalendarOutlined />, onClick: () => openPanle({ key: "AnnualLeaveDates" }) },
          { name: "Define Work Week", icon: <CalendarWorkWeekIcon />, onClick: () => openPanle({ key: "DefineWorkWeek" }) },
          { name: "Public And Government Holidays", icon: <CalendarSettingsIcon />, onClick: () => openPanle({ key: "PublicAndGovernmentHolidays", title: "Public And Government Holidays", width: 700 }) },
          { name: "Show Sample Data In Dashboard", icon: <GoToDashboardIcon />, onClick: () => openPanle({ key: "ShowSampleDataInDashboard" }) },
          { name: "Make Notes Required", icon: <ImportantIcon />, onClick: () => openPanle({ key: "MakeNotesRequired" }) },
        ]
      },
    ],
    [
      {
        title: "Leaves",
        settings: [
          { name: "Leaves", icon: <LeaveIcon />, onClick: () => openPanle({ key: "Leaves", title: "Leaves", width: 700 }) },
          { name: "Allow Backdate Leaves", icon: <CalendarReplyIcon />, onClick: () => openPanle({ key: "AllowBackdateLeaves", title: "Leaves", width: 700 }) },
        ]
      },
    ],
    [
      {
        title: "Reports",
        settings: [
          { name: "Work Report", icon: <CRMReportIcon />, onClick: () => openPanle({ key: "WorkReport" }) }
        ]
      },
    ],
  ];

  return (
    <>
      <div className='text-[14px] w-full px-2'>
        <div className='p-5 w-full flex items-center justify-center'>
          <Input prefix={<SearchOutlined className='primarytext mr-[2px]' />} placeholder="Search Leave Manager Settings" className='!w-[90%] sm:!w-[50%]' onChange={handleSearchChange} allowClear />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 px-1">
          {AllSettings?.map((items: any, idx) => (
            <div className='flex flex-col gap-4 w-full' key={`${items?.title} ${idx}`}>
              {items?.map(({ title, settings }: any) => (
                <div key={title} className="PanleBGcolor w-full rounded-sm flex flex-col">
                  <div className="pl-[10px] pb-[5px] font-semibold pt-2 primarytext border-b border-gray-300">
                    {title}
                  </div>
                  <div className="pl-1 pb-[10px]">
                    {filterSettings(settings).map(({ name, icon, onClick, idx }: any) => (
                      <div key={title + name + idx} className="flex items-center gap-[5px] p-[10px] pb-0 cursor-pointer" onClick={onClick}>
                        <span className="primarytext flex items-center">{icon}</span>
                        <span className="text-[#333]">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <RDrawer
        title={openKey?.title}
        open={["Leaves", "WorkReport", "PublicAndGovernmentHolidays"]?.includes(openKey?.key)}
        closePanle={closePanle}
        drawerId="SettingsDrawer"
        size={openKey?.width || "600px"}
      >
        {openKey?.key === "Leaves" && <Leaves />}
        {openKey?.key === "PublicAndGovernmentHolidays" && <PublicHolidays />}
      </RDrawer>
    </>
  )
}

export default LeaveSettings
