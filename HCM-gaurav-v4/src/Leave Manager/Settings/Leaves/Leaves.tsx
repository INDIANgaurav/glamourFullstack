import { useEffect, useState } from "react";
import { Checkbox, Popconfirm, Spin } from "antd";
import { PlusOutlined, ImportOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import { deleteData, getData, postData, putData } from "../../../Shared/ReusableCalls/ReusableCalls";
import { UrlLeaveTypes } from "../../../Shared/Constants/constants";
import { FiEdit2 } from "react-icons/fi";
import { RFormWithDrawer, RiDeleteBin4Line, type FormFieldConfig } from "windly";
import { SuccessAlert, WarningAlert } from "../../../Shared/Reusable Funcations/ReusableFuncation";
interface LeaveType {
  id: string;
  userId: string;
  leaveType: string;
  isShow: boolean;
  isPartialDay: boolean;
  isShowInCalendar: boolean;
  calculateBasedOn?: string;
  leaveStartDate?: string;
  leaveEndDate?: string;
  leaveApprover?: string;
  leavePerYear?: number;
  color?: string;
  isLeaveAdvanceNotify?: number;
}

const Leaves: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [LeaveFormData, setLeaveFormData] = useState<LeaveType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [editRecord, setEditRecord] = useState<any>({});

  const formConfig: FormFieldConfig[] = [
    { label: "Add Leave Type Name", name: "leaveType", type: "text", rules: [{ required: true, message: "Please enter the Leave Type Name" }] },
    {
      label: 'Leave Type Configuration',
      type: 'multipleCheckboxRow',
      multipleCheckboxRow: [
        { name: 'isShow', label: 'Display Status' },
        { name: 'isPartialDay', label: 'Partial Day' },
        { name: 'isShowInCalendar', label: 'Show in Calendar' },
      ],
      css: "",
    },
    // {
    //   label: 'Calculate Based On',
    //   name: 'calculateBasedOn',
    //   type: 'checkboxGroup',
    //   checkboxGroup: [
    //     { label: 'Days', value: 'days' },
    //     { label: 'Hours', value: 'hours' },
    //   ],
    //   rules: [{ required: true, message: "Please select calculate based on" }],
    // },
    { label: "Leave Start Date", name: "leaveStartDate", type: "date", rules: [{ required: true, message: "Please select start date" }], },
    { label: "Leave End Date", name: "leaveEndDate", type: "date", rules: [{ required: true, message: "Please select end date" }], },
    { label: "Leave Per Year", name: "leavePerYear", type: "number", rules: [{ required: true, message: "Please enter leave per year" }], },
    { label: "Leave Notice in adv(days)", name: "isLeaveAdvanceNotify", type: "number", rules: [{ required: true, message: "Please enter leave notice in adv(days)" }], },
    { label: "Leave Color", name: "color", type: "colorPicker", defaultValue: "#fff", rules: [{ required: true, message: "Please select leave color" }], },
  ];

  useEffect(() => {
    fetchLeaveTypes();
  }, []);

  const fetchLeaveTypes = async () => {
    setLoading(true);
    const response = await getData(UrlLeaveTypes);
    if (Array.isArray(response?.data)) {
      setLeaveFormData(response?.data);
    } else {
      setLeaveFormData([]);
    }
    setLoading(false);
  };

  const handleSubmit = async (val: any) => {
    const payload = {
      leaveType: val.leaveType,
      isShow: val?.isShow || false,
      isPartialDay: val?.isPartialDay || false,
      isShowInCalendar: val?.isShowInCalendar || false,
      calculateBasedOn: "days",
      leaveStartDate: val.leaveStartDate,
      leaveEndDate: val.leaveEndDate,
      leavePerYear: val.leavePerYear,
      isLeaveAdvanceNotify: val.isLeaveAdvanceNotify,
      color: val?.color?.metaColor?.toHexString(),
    };
    let res;
    if (editRecord?.id) {
      res = await putData(`${UrlLeaveTypes}/${editRecord?.id}`, payload, true);
    } else {
      res = await postData(UrlLeaveTypes, payload, true);
    }
    if (res?.status === 200 || res?.status === 201) {
      await SuccessAlert("Saved Successfully", "LeaveTypeDrawer");
      fetchLeaveTypes();
      setDrawerOpen(false);
    } else {
      WarningAlert(res, "LeaveTypeDrawer", null, true);
    }
  };

  return (
    <Spin spinning={loading} >
      <div className="flex items-center gap-1 mb-2">
        <button
          className="cursor-pointer fatbutton"
          onClick={() => setDrawerOpen(true)}
        >
          <PlusOutlined /> Add
        </button>
        {/* <button className="fatbutton">
          <ImportOutlined /> Import Leaves
        </button> */}


      </div>
      <div className="flex flex-col gap-3">
        {LeaveFormData?.map((leave, index) => (
          <div key={index} className="bg-white shadow p-3 pb-4 rounded-sm grid gap-2">
            <div className="flex items-center justify-between">
              <div className="font-bold text-lg">{leave.leaveType}</div>
              <div className="flex items-center gap-5">
                <FiEdit2 className='primarytext cursor-pointer' onClick={() => { setEditRecord(leave); setDrawerOpen(true); }} />
                <Popconfirm
                  title="Delete the task"
                  description="Are you sure to delete this item ?"
                  icon={<QuestionCircleOutlined style={{ color: "red" }} />}
                  onConfirm={async () => {
                    await deleteData(`${UrlLeaveTypes}/${leave?.id}`, "SettingsDrawer");
                    fetchLeaveTypes();
                  }}
                  placement="leftBottom"
                >
                  <RiDeleteBin4Line size={15} className='primarytext cursor-pointer' />
                </Popconfirm>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Checkbox checked={leave.isShow} onClick={(e) => e.preventDefault()} />  Display Status
              </div>
              <div>
                <Checkbox checked={leave.isPartialDay} onClick={(e) => e.preventDefault()} />  Partial Day
              </div>
              <div>
                <Checkbox checked={leave.isShowInCalendar} onClick={(e) => e.preventDefault()} />   Show in Calendar
              </div>
              {/* <div>
                <Checkbox onClick={(e) => e.preventDefault()} />  Leave notice in adv(days)
              </div> */}
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 rounded-[1px]" style={{ backgroundColor: leave?.color || "#fff" }} />
                Leave Color
              </div>
            </div>
          </div>
        ))}
      </div>
      <RFormWithDrawer
        title={editRecord?.id ? "Edit Leave" : "Add Leave"}
        open={drawerOpen}
        record={editRecord}
        closePanle={() => { setDrawerOpen(false); setEditRecord({}); }}
        onSubmit={handleSubmit}
        loading={false}
        formConfig={formConfig}
        buttonText={editRecord?.id ? "Update" : "Submit"}
        drawerId="LeaveTypeDrawer"
      />
    </Spin>
  );
};

export default Leaves;
