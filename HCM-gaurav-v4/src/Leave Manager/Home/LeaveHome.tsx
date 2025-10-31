import { useContext, useEffect, useState } from "react";
import { getData } from "../../Shared/ReusableCalls/ReusableCalls";
import {
  UrlLeave,
  UrlLeaveBalance,
  UrlLeavesCalendar,
  UrlLeaveTypes,
} from "../../Shared/Constants/constants";
import { Skeleton, Tabs } from "antd";
import { MoreOutlined, PlusOutlined } from "@ant-design/icons";
import CalendarView, { type LeaveRequest } from "./Calenderview";
import {
  ReminderPersonIcon,
  TextDocumentSharedIcon,
} from "@fluentui/react-icons-mdl2";
import ApplyLeave from "./ApplyLeave";
import MyLeaves from "./MyLeaves";
import { Context } from "../../HCM/Context/Context";
import MyApprovals from "./MyApprovals";
import { RMenus } from "windly";
export interface leaveBalanceType {
  remainingLeaves: number;
  leaveTypes: {
    leavePerYear: number;
    leaveType: string;
  };
  id: string | number;
}
export interface LeaveType {
  id: string | number;
  leaveType: string;
  [key: string]: any;
}
export interface MyLeaveType {
  startDate: string;
  endDate: string;
  reason: string;
  leaveBalance: string;
  id: string;
  userId: string;
  leaveType: string;
  status: string;
  createdAt: string;
}
export interface MyApprovalsType {
  adminId: string;
  department: string;
  designation: string;
  email: string;
  employeeManagerId: string;
  endDate: string;
  id: string;
  jobTitle: string;
  leaveId: string;
  leavePerYear: number;
  leaveType: string;
  name: string;
  reason: string;
  remainingLeaves: number;
  role: string;
  startDate: string;
  status: string;
  subRole: string;
  createdAt: string;
}
const LeaveHome = () => {
  const { userInformation } = useContext(Context);
  const [leaveBalance, setLeaveBalance] = useState<leaveBalanceType[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([]);
  const [myLeaves, setMyLeaves] = useState<MyLeaveType[]>([]);
  const [myApprovals, setMyApprovals] = useState<MyApprovalsType[]>([]);
  const [activeTab, setActiveTab] = useState("applyLeave");
  const [allLeaves, setAllLeaves] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    getLeaveTypes();
    getLeaveBalance();
    fetchLeaves();
    fetchAllLeaves();
    if (userInformation?.subRole == "MANAGER") {
      fetchLeaveRequests();
    }
  }, []);

  const fetchAllLeaves = async () => {
    const res = await getData(UrlLeavesCalendar);
    console.log(res, "res", userInformation);
    if (res?.data) {
      setAllLeaves(res?.data);
    }
  };

  const getLeaveTypes = async () => {
    const res = await getData(UrlLeaveTypes);
    if (res?.statusCode === 200 && res?.data) {
      setLeaveTypes(res?.data);
    }
  };
  const getLeaveBalance = async () => {
    const res = await getData(UrlLeaveBalance);
    console.log(res);
    if (res?.statusCode === 200 && res?.data) {
      const sortedBalance = [...(res?.data ?? [])].sort(
        (a, b) =>
          (a?.leaveTypes?.order ?? Infinity) -
          (b?.leaveTypes?.order ?? Infinity)
      );
      console.log(sortedBalance);
      setLeaveBalance(sortedBalance);
    }
    setLoading(false);
  };
  const fetchLeaves = async () => {
    const data = await getData(UrlLeave);
    if (Array.isArray(data?.data)) {
      setMyLeaves(data?.data);
    }
    setLoading(false);
  };
  const fetchLeaveRequests = async () => {
    const data = await getData(UrlLeave + "/requests");
    if (Array.isArray(data?.data)) {
      setMyApprovals(data?.data);
    }
    setLoading(false);
  };

  const HomeTabs = [
    {
      label: "Apply Leave",
      key: "applyLeave",
      icon: <PlusOutlined />,
      children: (
        <ApplyLeave
          leaveTypes={leaveTypes}
          leaveBalance={leaveBalance}
          getLeaveBalance={getLeaveBalance}
          fetchLeaves={fetchLeaves}
          fetchAllLeaves={fetchAllLeaves}
        />
      ),
    },
    {
      label: "My Leave",
      key: "myLeaves",
      icon: <TextDocumentSharedIcon />,
      children: <MyLeaves myLeaves={myLeaves} />,
    },
    ...(userInformation?.subRole == "MANAGER" ||
    userInformation?.role == "ADMIN"
      ? [
          {
            label: "My Approvals",
            key: "myApprovals",
            icon: <ReminderPersonIcon />,
            children: (
              <MyApprovals
                myApprovals={myApprovals}
                fetchLeaveRequests={fetchLeaveRequests}
              />
            ),
          },
        ]
      : []),
  ];
  const SkeletonTabs = Array(4)
    ?.fill(null)
    ?.map((_, index) => ({
      key: String(index),
      label: (
        <Skeleton.Button
          active={true}
          size="large"
          shape="default"
          className="!w-[150px] !h-[55px]"
        />
      ),
    }));

  const leaveTabs = leaveBalance?.map((item) => ({
    key: String(item?.id),
    label: (
      <>
        <p className="text-xl font-semibold">
          {item?.remainingLeaves ?? 0}/{item?.leaveTypes?.leavePerYear ?? 0}
        </p>
        <p className="text-sm truncate max-w-full text-left">
          {item?.leaveTypes?.leaveType ?? "N/A"}
        </p>
      </>
    ),
  }));

  return (
    <div className="pr-1 pl-1.5 md:px-1">
      <RMenus
        items={loading || !leaveTabs?.length ? SkeletonTabs : leaveTabs}
        mainContainerClassName="flex items-center mb-2 md:w-1/2"
        itemGap={4}
        overflowButton={<MoreOutlined />}
        visibleItemClassName={`text-sm primary text-white ${
          loading || !leaveTabs?.length ? "" : "px-3 py-1"
        } transition whitespace-nowrap text-center cursor-pointer w-full max-w-[150px]  h-[55px]`}
        overflowButtonClassName="text-lg primary text-white p-1 transition whitespace-nowrap text-center cursor-pointer relative h-[55px] flex items-center justify-center"
        hiddenItemClassName="text-sm primary text-white px-3 py-1 transition whitespace-nowrap cursor-pointer w-full max-w-[150px] min-w-[130px] h-[55px]"
        hiddenMainContainerClassName="absolute right-0 top-15 flex flex-col bg-white shadow z-10 max-h-[300px] overflow-y-auto gap-1"
        // activeItemKey="3"
        // activeItemClassName="bg-blue-500 text-white"
      />

      <div className="flex flex-col gap-9 md:flex-row md:gap-3 w-full">
        <div className="w-full md:w-1/2">
          <Tabs
            key="homeTabs"
            items={HomeTabs}
            type="line"
            size="small"
            activeKey={activeTab}
            onChange={(key) => {
              setActiveTab(key);
            }}
          />
        </div>
        <div className="w-full md:w-1/2">
          <CalendarView
            leaveTypes={leaveTypes}
            myLeaves={myLeaves}
            allLeaves={allLeaves}
          />
        </div>
      </div>
    </div>
  );
};
export default LeaveHome;
