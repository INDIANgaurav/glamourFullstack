import { useContext, useEffect, useState } from "react";
import type { LeaveType, leaveBalanceType } from "./LeaveHome";
import { postData } from "../../Shared/ReusableCalls/ReusableCalls";
import {
  SuccessAlert,
  WarningAlert,
} from "../../Shared/Reusable Funcations/ReusableFuncation";
import { UrlLeave } from "../../Shared/Constants/constants";
import { Button, DatePicker, Input, Radio, Switch } from "antd";
import dayjs, { Dayjs } from "dayjs";
import TextArea from "antd/es/input/TextArea";
import { Context } from "../../HCM/Context/Context";

const ApplyLeave = ({
  leaveTypes,
  leaveBalance,
  getLeaveBalance,
  fetchAllLeaves,
  fetchLeaves,
}: {
  leaveTypes: LeaveType[];
  leaveBalance: leaveBalanceType[];
  getLeaveBalance: () => void;
  fetchAllLeaves: () => void;
  fetchLeaves: () => void;
}) => {
  const { userInformation } = useContext(Context);

  const [formData, setFormData] = useState({
    title: "",
    leaveTypeId: "",
    partial: false,
    startDate: null as Dayjs | null,
    endDate: null as Dayjs | null,
    notes: "",
  });

  const handleChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    if (leaveTypes?.length) {
      setFormData((prev) => ({
        ...prev,
        leaveTypeId: leaveTypes[0]?.id?.toString() || "",
      }));
    }
  }, [leaveTypes, userInformation]);

  const selectedBalance = leaveBalance?.find(
    (lb) => lb?.leaveTypes?.id?.toString() === formData.leaveTypeId?.toString()
  );

  const totalLeaves = selectedBalance?.leaveTypes?.leavePerYear ?? 0;
  const remainingLeaves = selectedBalance?.remainingLeaves ?? 0;
  const usedLeaves = totalLeaves - remainingLeaves;

  const numberOfDays =
    formData.startDate && formData.endDate
      ? dayjs(formData.endDate).diff(dayjs(formData.startDate), "day") + 1
      : 0;

  const applyLeave = async () => {
    const formatted = {
      leaveTypeId: formData.leaveTypeId,
      startDate: formData.startDate
        ? dayjs(formData.startDate).toISOString()
        : null,
      endDate: formData.endDate ? dayjs(formData.endDate).toISOString() : null,
      reason: formData.notes || "",
      title: formData.title || "",
      partial: formData.partial,
    };

    const res = await postData(UrlLeave, formatted, true);

    if (res?.status === 200 || res?.status === 201) {
      SuccessAlert("Leave applied successfully!", "default");
      setFormData({
        title: "",
        leaveTypeId: leaveTypes[0]?.id?.toString() || "",
        partial: false,
        startDate: null,
        endDate: null,
        notes: "",
      });
      getLeaveBalance();
      fetchAllLeaves();
      fetchLeaves();
    } else {
      WarningAlert(res, "default");
    }
  };

  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <div>
        <div className="font-semibold mb-0.5">
          Title <span className="text-red-500">*</span>
        </div>
        <Input
          placeholder="Please Enter Title"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
      </div>

      <div className="flex flex-col">
        <div className="flex justify-between items-center">
          <div className="font-semibold mb-0.5">
            Select Leave Type <span className="text-red-500">*</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium mb-[5px]">Partial Day</span>
            <div className="flex items-center gap-1">
              <Switch
                checked={formData.partial}
                size="small"
                onChange={(val) => handleChange("partial", val)}
              />
              <span className="text-gray-600 text-sm">
                {formData.partial ? "On" : "Off"}
              </span>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto whitespace-nowrap rounded py-2 ">
          <Radio.Group
            value={formData.leaveTypeId}
            onChange={(e) => handleChange("leaveTypeId", e.target.value)}
          >
            {leaveTypes?.map((type) => (
              <Radio key={type.id} value={type.id} className="inline-block">
                {type.leaveType}
              </Radio>
            ))}
          </Radio.Group>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="font-semibold mb-0.5">
            Start Date <span className="text-red-500">*</span>
          </div>
          <DatePicker
            className="w-full"
            value={formData.startDate}
            onChange={(val) => handleChange("startDate", val)}
          />
        </div>
        <div>
          <div className="font-semibold mb-0.5">
            End Date <span className="text-red-500">*</span>
          </div>
          <DatePicker
            className="w-full"
            value={formData.endDate}
            onChange={(val) => handleChange("endDate", val)}
          />
        </div>
      </div>

      <div>
        <div className="font-semibold">Notes To Approver</div>
        <TextArea
          rows={3}
          placeholder="Please Enter Notes"
          value={formData.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
        />
      </div>

      <div className="flex gap-4">
        <div className="space-y-4 w-1/2">
          <div>
            <label className="font-medium">Approver</label>
            <Input
              value={userInformation?.employeeManagerId?.fullName || "N/A"}
              disabled
            />
          </div>
          <div className="flex mt-3 gap-2">
            <Button type="primary" onClick={applyLeave}>
              Submit
            </Button>
            <Button>Save Draft</Button>
          </div>
        </div>

        {/* Leave Stats */}
        <div className="flex flex-col text-sm text-gray-700 space-y-1 w-full max-w-sm">
          <div className="flex justify-between">
            <span>Total leaves this year:</span>
            <span className="font-semibold">{totalLeaves}</span>
          </div>
          <div className="flex justify-between">
            <span>Leaves entitlement:</span>
            <span className="font-semibold">{totalLeaves}</span>
          </div>
          <div className="flex justify-between">
            <span>Leaves remaining:</span>
            <span className="font-semibold">{remainingLeaves}</span>
          </div>
          <div className="flex justify-between">
            <span>Leaves used:</span>
            <span className="font-semibold">{usedLeaves}</span>
          </div>
          <div className="flex justify-between">
            <span>No of days:</span>
            <span className="font-semibold">{numberOfDays}</span>
          </div>
          <div className="flex justify-between">
            <span>Next year used leave:</span>
            <span className="font-semibold">0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeave;
