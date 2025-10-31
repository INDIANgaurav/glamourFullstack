import { useState } from "react";
import { Table, Tabs } from "antd";
import dayjs from "dayjs";
import { getColumnSearchProps } from "windly";
import type { MyLeaveType } from "./LeaveHome";
import { statusColor } from "../../Shared/Reusable/ReusableFuncation";



const MyLeaves = ({ myLeaves }: { myLeaves: MyLeaveType[] }) => {
  const [activeTab, setActiveTab] = useState("all");

  const columns: any[] = [
    {
      title: "Leave Type",
      dataIndex: "leaveType",
      key: "leaveType",
      ellipsis: true,
      ...getColumnSearchProps("leaveType", myLeaves),
    },
    {
      title: "Start Date",
      dataIndex: "startDate",
      key: "startDate",
      render: (text: string) => (
        <>
          {dayjs(text)?.format("YYYY-MM-DD")}
        </>
      ),
      sorter: (a: MyLeaveType, b: MyLeaveType) => dayjs(a.startDate).unix() - dayjs(b.startDate).unix(),
    },
    {
      title: "End Date",
      dataIndex: "endDate",
      key: "endDate",
      render: (text: string) => (
        <>
          {dayjs(text)?.format("YYYY-MM-DD")}
        </>
      ),
      sorter: (a: MyLeaveType, b: MyLeaveType) => dayjs(a.endDate).unix() - dayjs(b.endDate).unix(),
    },
    {
      title: "Days",
      key: "days",
      render: (_: any, record: MyLeaveType) => {
        const days = Math.ceil((new Date(record.endDate).getTime() - new Date(record.startDate).getTime()) / (1000 * 3600 * 24)) + 1;
        return (
          <>
            {days > 0 ? `${days} Day(s)` : "-"}
          </>
        );
      },
    },
    {
      title: "Request Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text: string) => (
        <>
          {dayjs(text).format("YYYY-MM-DD")}
        </>
      ),
      sorter: (a: MyLeaveType, b: MyLeaveType) => dayjs(a.createdAt).unix() - dayjs(b.createdAt).unix(),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      ...getColumnSearchProps("status", myLeaves),
      fixed: "right",
      render: (text: string) => (
        <span className={`${statusColor(text)}`}>
          {text}
        </span>
      ),
    },
  ];

  return (
    <>
      <Tabs
        items={[
          { key: "all", label: `All` },
          { key: "pending", label: `Pending` },
          { key: "rejected", label: `Rejected` },
          { key: "approved", label: `Approved` },
          { key: "cancelled", label: `Cancelled` },
        ]}
        type="line"
        size="small"
        activeKey={activeTab}
        onChange={(key) => {
          setActiveTab(key);
        }}
      />
      <Table
        key={"Leaves"}
        tableLayout="fixed"
        virtual
        rowKey={"id"}
        size="middle"
        columns={columns}
        dataSource={myLeaves?.filter((item) => activeTab === "all" ? true : item?.status === activeTab)}
        pagination={false}
        rowClassName={(_, index) => index % 2 === 0 ? "table-row-light" : "table-row-dark"}
        scroll={{ y: 500, x: 1000 }}
        footer={() => (
          <div className="font-semibold">
            {`Total Records :  ${myLeaves?.length}`}
          </div>
        )}
      />
    </>
  );
};

export default MyLeaves;
