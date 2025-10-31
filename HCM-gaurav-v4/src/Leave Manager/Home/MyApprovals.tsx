import { useState } from "react";
import { Button, Descriptions, Table } from "antd";
import dayjs from "dayjs";
import { getColumnSearchProps, RDrawer } from "windly";
import type { MyApprovalsType } from "./LeaveHome";
import { putData } from "../../Shared/ReusableCalls/ReusableCalls";
import { UrlLeave } from "../../Shared/Constants/constants";
import { SuccessAlert } from "../../Shared/Reusable Funcations/ReusableFuncation";
import { statusColor } from "../../Shared/Reusable/ReusableFuncation";

const MyApprovals = ({ myApprovals, fetchLeaveRequests }: { myApprovals: MyApprovalsType[]; fetchLeaveRequests: () => void }) => {
  // const [activeTab, setActiveTab] = useState("All");
  const [selectedLeave, setSelectedLeave] = useState<MyApprovalsType | null>(null);
  const [openLeaveDrawer, setOpenLeaveDrawer] = useState(false);

  const columns: any[] = [
    {
      title: "Employee Name",
      dataIndex: "name",
      key: "name",
      ellipsis: true,
      width: 180,
      ...getColumnSearchProps("name", myApprovals),
      render: (text: string, record: MyApprovalsType) => (
        <span className="primarytext cursor-pointer" onClick={() => { setSelectedLeave(record); setOpenLeaveDrawer(true) }}>
          {text}
        </span>
      ),
    },
    {
      title: "Leave Type",
      dataIndex: "leaveType",
      key: "leaveType",
      ellipsis: true,
      ...getColumnSearchProps("leaveType", myApprovals),
      render: (text: string, record: MyApprovalsType) => (
        <span className="primarytext cursor-pointer">
          {text}
        </span>
      ),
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
      sorter: (a: MyApprovalsType, b: MyApprovalsType) => dayjs(a.startDate).unix() - dayjs(b.startDate).unix(),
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
      sorter: (a: MyApprovalsType, b: MyApprovalsType) => dayjs(a.endDate).unix() - dayjs(b.endDate).unix(),
    },
    {
      title: "Days",
      key: "days",
      render: (_: any, record: MyApprovalsType) => {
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
      // sorter: (a: MyApprovalsType, b: MyApprovalsType) => dayjs(a.createdAt).unix/() - dayjs(b.createdAt).unix(),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      ...getColumnSearchProps("status", myApprovals),
      fixed: "right",
      render: (text: string) => (
        <span className={`${statusColor(text)}`}>
          {text}
        </span>
      ),
    },

  ];

  const handleStatus = async (status: string, leaveId: string) => {
    const res = await putData(UrlLeave + "/request", { status, leaveId });
    if (res?.status === 201) {
      fetchLeaveRequests();
      await SuccessAlert("Update Sucesssfully", "LeaveDetails")
      setOpenLeaveDrawer(false);
    }
  }

  return (
    <>
      {/* <Tabs
        items={[
          { key: "pending", label: `Approvals` },
          // { key: "Cancelled", label: `Cancelled` },
          { key: "canclations", label: `Canclations` },
          { key: "approved", label: `Approved` },
          { key: "rejected", label: `Rejected` },
        ]}
        type="line"
        size="small"
        activeKey={activeTab}
        onChange={(key) => {
          setActiveTab(key);
        }}
      /> */}
      <Table
        key={"Leaves"}
        tableLayout="fixed"
        virtual
        rowKey={"id"}
        size="middle"
        columns={columns}
        dataSource={myApprovals}
        className='mt-1'
        pagination={false}
        rowClassName={(_, index) => index % 2 === 0 ? "table-row-light" : "table-row-dark"}
        scroll={{ y: 500, x: 1000 }}
        footer={() => (
          <div className="font-semibold">
            {`Total Records :  ${myApprovals?.length}`}
          </div>
        )}
      />
      <RDrawer
        open={openLeaveDrawer}
        closePanle={() => setOpenLeaveDrawer(false)}
        title="Leave Details"
        drawerId="LeaveDetails"
      >
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="Title">{selectedLeave?.name}</Descriptions.Item>
          <Descriptions.Item label="Requested By">
            {selectedLeave?.name}
          </Descriptions.Item>
          <Descriptions.Item label="Start Date">
            {new Date(selectedLeave?.startDate ?? "")?.toLocaleDateString()}
          </Descriptions.Item>
          <Descriptions.Item label="End Date">
            {new Date(selectedLeave?.endDate ?? "")?.toLocaleDateString()}
          </Descriptions.Item>
          <Descriptions.Item label="Notes To Approver">
            {selectedLeave?.reason || "-"}
          </Descriptions.Item>
          <Descriptions.Item label="Leave Type">
            {selectedLeave?.leaveType}
          </Descriptions.Item>
          {/* <Descriptions.Item label="No of Days"> */}
          {/* {Math.ceil((new Date(selectedLeave.endDate).getTime() - new Date(selectedLeave.startDate).getTime()) / (1000 * 3600 * 24)) + 1} */}
          {/* </Descriptions.Item> */}
          <Descriptions.Item label="Status">
            {selectedLeave?.status}
          </Descriptions.Item>
        </Descriptions>
        {selectedLeave?.status == "pending" ?
          <div className="flex gap-4 mt-4">
            <Button
              type="primary"
              className="prmiary"
              onClick={() => handleStatus("approved", selectedLeave?.leaveId)}
            >
              Approved
            </Button>
            <Button
              onClick={() => handleStatus("rejected", selectedLeave?.leaveId)}
            >
              Rejected
            </Button>
          </div>
          : null}
      </RDrawer>
    </>
  );
};

export default MyApprovals;
