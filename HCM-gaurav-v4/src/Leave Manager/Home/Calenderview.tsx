import { useEffect, useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import { AiOutlineArrowsAlt } from "react-icons/ai";
import { IoMdClose } from "react-icons/io";
import { Select } from "antd";
import type { LeaveType, MyLeaveType } from "./LeaveHome";
import { useContext } from "react";
import { Context } from "../../HCM/Context/Context";
import { UrlLeavesCalendar } from "../../Shared/Constants/constants";
import { getData } from "../../Shared/ReusableCalls/ReusableCalls";
import dayjs from "dayjs";
const { Option } = Select;
type User = {
  department: string | null;
  designation: string | null;
  email: string;
  employeeManagerId: string | null;
  fullName: string;
  id: string;
  jobTitle: string | null;
  role: "USER" | "ADMIN" | "MANAGER";
  subRole: string;
};

export type LeaveRequest = {
  id: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  status: "approved" | "pending" | "rejected";
  userId: string;
  user: User;
};
export default function CalendarView({
  leaveTypes,
  myLeaves,
  allLeaves,
}: {
  leaveTypes: LeaveType[];
  myLeaves: MyLeaveType[];
  allLeaves: LeaveRequest[];
}) {
  const { userInformation } = useContext(Context);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedType, setSelectedType] = useState("my");
  const calendarRef = useRef<FullCalendar | null>(null);
  useEffect(() => {
    calendarRef.current?.getApi().updateSize();
  }, [isFullScreen, myLeaves, allLeaves, selectedType]);

  const calendarEvents = useMemo(() => {
    return allLeaves
      .filter((event: LeaveRequest) => {
        // console.log(event)
        if (event.status === "rejected") return false;
        switch (selectedType) {
          case "my":
            return event.user.id === userInformation?.userId;
          case "department":
            return event.user.department === userInformation?.department;
          default:
            return true;
        }
      })
      .map((event: LeaveRequest) => ({
        id: event.id,
        title: event.user.fullName,
        start: event.startDate,
        end: dayjs(event.endDate).add(1, "day").format("YYYY-MM-DD"),
        allDay: true,
        color: leaveTypes.find(
          (type: LeaveType) => type.leaveType === event.leaveType
        )?.color,
      }));
  }, [allLeaves, selectedType, leaveTypes, userInformation]);

  return (
    <div
      className={`${
        isFullScreen ? "fixed inset-0 z-50 bg-white overflow-auto p-2" : ""
      }`}
    >
      <div className="flex items-end justify-between flex-col gap-2 mb-3 md:flex-row md:items-center">
        <Select
          className="w-full md:w-50"
          value={selectedType}
          onChange={(value) => setSelectedType(value)}
        >
          <Option value="my">My Calendar</Option>
          <Option value="department">Department</Option>
          <Option value="organization">Organization</Option>
        </Select>
        <div className="flex items-center gap-3">
          {leaveTypes?.map((type) => (
            <div
              key={type.id}
              className="flex items-center gap-1"
              title={type?.leaveType}
            >
              <div
                className={`w-2 h-2`}
                style={{ backgroundColor: type?.color }}
              ></div>
              <span className="text-xs text-[#333]">
                {type?.leaveType?.length > 8
                  ? `${type?.leaveType?.slice(0, 8)}...`
                  : type?.leaveType}
              </span>
            </div>
          ))}
          {isFullScreen ? (
            <IoMdClose
              className="text-red-600 cursor-pointer"
              onClick={() => setIsFullScreen(false)}
              title="Close Full View"
            />
          ) : (
            <AiOutlineArrowsAlt
              className="primarytext cursor-pointer"
              onClick={() => setIsFullScreen(true)}
              title="Full Preview"
            />
          )}
        </div>
      </div>
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        height="auto"
        events={calendarEvents || []}
      />
    </div>
  );
}
