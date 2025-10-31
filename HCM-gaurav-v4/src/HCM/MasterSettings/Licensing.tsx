import { PlusOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Table } from "antd";
import { useEffect, useState } from "react";
import { RiDeleteBin4Line } from "react-icons/ri";
import { FiEdit2 } from "react-icons/fi";
import { RFormWithDrawer } from "windly";
import dayjs from "dayjs";
import {
  SuccessAlert,
  WarningAlert,
} from "../../Shared/Reusable Funcations/ReusableFuncation";
import {
  deleteData,
  getData,
  postData,
  putData,
} from "../../Shared/ReusableCalls/ReusableCalls";
import { UrlLicense, UrlLicenseById } from "../../Shared/Constants/constants";

interface LicenseRecord {
  id?: string;
  masterId?: string;
  key: string;
  userLimit: number | string;
  validFrom: any;
  validTo: any;
  metadata: {
    plan: string;
    modules: string[];
  };
  isActive: boolean;
}

const Licensing = () => {
  const [loading, setLoading] = useState(false);
  const [addEditOpen, setAddEditOpen] = useState(false);
  const [allLicenses, setAllLicenses] = useState<LicenseRecord[]>([]);
  const [editRecord, setEditRecord] = useState<LicenseRecord>({
    key: "",
    userLimit: "",
    validFrom: null,
    validTo: null,
    metadata: { plan: "", modules: [] },
    isActive: true,
  });

  const generateLicenseKey = () => {
    const year = new Date().getFullYear();
    const prefix = `LIC-${year}-`;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let randomPart = "";
    for (let i = 0; i < 6; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return prefix + randomPart;
  };

  const GetPanelData = async () => {
    setLoading(true);
    const res = await getData(UrlLicense);
    const normalizedData = (res?.data || []).map((lic: any) => ({
      ...lic,
      key: lic.licenseKey,
      id: lic.id,
      masterId: lic.masterId,
      validFrom: lic.validFrom ? dayjs(lic.validFrom) : null,
      validTo: lic.validTo ? dayjs(lic.validTo) : null,
      metadata: {
        ...lic.metadata,
        modules: [].concat(lic?.metadata?.modules || []),
      },
    }));
    setAllLicenses(normalizedData);
    setLoading(false);
  };

  const handleAddClick = () => {
    const newKey = generateLicenseKey();
    setEditRecord({
      key: newKey,
      userLimit: "",
      validFrom: null,
      validTo: null,
      metadata: { plan: "", modules: [] },
      isActive: true,
    });
    setAddEditOpen(true);
  };

  const PostPanelData = async (val: LicenseRecord) => {
    setLoading(true);
    if (!val.key) val.key = generateLicenseKey();

    let res;
    if (editRecord?.id) {
      res = await putData(UrlLicenseById(editRecord.id), {
        ...val,
        masterId: editRecord.masterId,
      });
    } else {
      res = await postData(UrlLicense, val);
    }

    if (res?.status === 200 || res?.status === 201) {
      await SuccessAlert(
        editRecord?.id
          ? "License updated successfully"
          : "License created successfully"
      );
      closeAddEdit();
      GetPanelData();
    } else {
      WarningAlert(res, "licenseform", null, true);
    }
    setLoading(false);
  };

  const DeleteLicense = async (id: string) => {
    const res = await deleteData(UrlLicenseById(id), "licenseform");

    if (res?.status === 200 || res?.status === 201) {
      await SuccessAlert("License deleted successfully");
    } else {
      WarningAlert(res, "licenseform");
    }
    GetPanelData();
  };

  const closeAddEdit = () => {
    setAddEditOpen(false);
    setEditRecord({
      key: "",
      userLimit: "",
      validFrom: null,
      validTo: null,
      metadata: { plan: "", modules: [] },
      isActive: true,
    });
  };

  useEffect(() => {
    GetPanelData();
  }, []);

  const columns = [
    { title: "License Key", dataIndex: "key", key: "key" },
    { title: "User Limit", dataIndex: "userLimit", key: "userLimit" },
    {
      title: "Valid From",
      dataIndex: "validFrom",
      key: "validFrom",
      render: (date: any) => (date ? dayjs(date).format("DD-MM-YYYY") : "-"),
    },
    {
      title: "Valid To",
      dataIndex: "validTo",
      key: "validTo",
      render: (date: any) => (date ? dayjs(date).format("DD-MM-YYYY") : "-"),
    },
    { title: "Plan", dataIndex: ["metadata", "plan"], key: "plan" },
    {
      title: "Modules",
      dataIndex: ["metadata", "modules"],
      key: "modules",
      render: (mods: any) =>
        Array.isArray(mods) ? mods.join(", ") : mods ? String(mods) : "-",
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      render: (status: boolean) => (status ? "Enabled" : "Disabled"),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: LicenseRecord) => (
        <div className="flex gap-3 items-center">
          <FiEdit2
            className="primarytext cursor-pointer"
            size={18}
            onClick={() => {
              setEditRecord({
                ...record,
                validFrom: record.validFrom ? dayjs(record.validFrom) : null,
                validTo: record.validTo ? dayjs(record.validTo) : null,
                metadata: {
                  plan: record.metadata.plan || "",
                  modules: record.metadata.modules || [],
                },
              });
              setAddEditOpen(true);
            }}
          />
          <Popconfirm
            title="Delete License"
            icon={<QuestionCircleOutlined style={{ color: "red" }} />}
            onConfirm={() => DeleteLicense(record.id!)}
          >
            <RiDeleteBin4Line
              size={18}
              className="primarytext cursor-pointer"
            />
          </Popconfirm>
        </div>
      ),
    },
  ];

  const formConfig = [
    {
      label: "License Key",
      name: "key",
      type: "text",
      defaultValue: editRecord.key,
      rules: [{ required: true, message: "Please enter the License key" }],
    },
    {
      label: "User Limit",
      name: "userLimit",
      type: "number",
      defaultValue: editRecord.userLimit,
      rules: [
        { required: true, message: "Please enter the User Limit" },
        {
          validator: (_: any, value: any) => {
            if (value <= 0)
              return Promise.reject("User limit must be positive");
            return Promise.resolve();
          },
        },
      ],
    },
    {
      label: "Valid From",
      name: "validFrom",
      type: "date",
      defaultValue: editRecord.validFrom,
      rules: [{ required: true, message: "Please select Valid From date" }],
    },
    {
      label: "Valid To",
      name: "validTo",
      type: "date",
      defaultValue: editRecord.validTo,
      rules: [
        { required: true, message: "Please select Valid To date" },
        ({ getFieldValue }: any) => ({
          validator(_: any, value: any) {
            const startDate = getFieldValue("validFrom");
            if (!value || !startDate) {
              return Promise.resolve();
            }
            if (dayjs(value).isBefore(dayjs(startDate), "day")) {
              return Promise.reject(
                new Error("End date must be after Start date")
              );
            }
            return Promise.resolve();
          },
        }),
      ],
    },
    {
      label: "Plan",
      name: ["metadata", "plan"],
      type: "dropdown",
      options: [
        { label: "Basic", value: "Basic" },
        { label: "Pro", value: "Pro" },
        { label: "Enterprise", value: "Enterprise" },
      ],
      defaultValue: editRecord.metadata.plan,
      rules: [{ required: true, message: "Please select Plan" }],
    },
    {
      label: "Modules",
      name: ["metadata", "modules"],
      type: "dropdown",
      mode: "multiple",
       maxTagCount: 4,
      options: [
        { label: "Leave", value: "leave" },
        { label: "Timesheet", value: "timesheet" },
        { label: "Clock", value: "clock" },
        { label: "Task", value: "task" },
      ],
      defaultValue: editRecord.metadata.modules,
      rules: [{ required: true, message: "Please select Modules" }],
    },
    {
      label: "License Status",
      name: "isActive",
      type: "toggle",
      defaultValue: editRecord.isActive,
      rules: [{ required: true, message: "Please select state of License" }],
    },
  ];

  return (
    <>
      <Button
        className="fatbutton"
        type="primary"
        icon={<PlusOutlined />}
        onClick={handleAddClick}
      >
        Add
      </Button>
      <Table
        loading={loading}
        size="middle"
        rowKey={"id"}
        className="mt-[5px]"
        columns={columns}
        dataSource={allLicenses}
        pagination={{ pageSize: 5 }}
        scroll={{ y: 380 }}
        footer={() => (
          <div className="font-semibold">
            {`Total Records : ${allLicenses?.length || 0}`}
          </div>
        )}
      />
      <RFormWithDrawer
        key={editRecord?.id || editRecord.key}
        title={editRecord?.id ? "Edit License" : "Add License"}
        open={addEditOpen}
        closePanle={closeAddEdit}
        record={editRecord}
        onSubmit={PostPanelData}
        loading={loading}
        formConfig={formConfig}
        buttonText={editRecord?.id ? "Update" : "Submit"}
        drawerId={"licenseform"}
      />
    </>
  );
};

export default Licensing;
