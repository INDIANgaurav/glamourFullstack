import { PlusOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Table } from "antd";
import { useEffect, useState } from "react";
import { RiDeleteBin4Line, RFormWithDrawer, FiEdit2 } from "windly";
import { URLDepartments } from "../../Shared/Constants/constants";
import { SuccessAlert, WarningAlert } from "../../Shared/Reusable Funcations/ReusableFuncation";
import { deleteData, getData, postData, putData } from "../../Shared/ReusableCalls/ReusableCalls";
const Departments = () => {
    const [loading, setLoading] = useState(false);
    const [addEditOpen, setAddEditOpen] = useState(false);
    const [editRecord, setEditRecord] = useState({ departmentName: "", departmentCode: "", id: "", });
    const [allDepartments, setAllDepartments] = useState([]);
    const formConfig = [
        { label: "Department Name", name: "departmentName", type: "text", rules: [{ required: true, message: "Please enter the Department Name" }] },
        { label: "Department Code", name: "departmentCode", type: "text", rules: [{ required: true, message: "Please enter the Department Code" }] },
    ];
    async function PostPanelData(val: { departmentName: string, departmentCode: string }) {
        setLoading(true)
        let res;
        if (editRecord && editRecord?.id) {
            res = await putData(`${URLDepartments}/${editRecord?.id}`, val, false, true);
        } else {
            res = await postData(URLDepartments, val);
        }
        if (res?.status == 200 || res?.status == 201) {
            await SuccessAlert("Saved Successfully", "departmentsform");
            closeAddEdit();
        } else {
            WarningAlert(res, "departmentsform", null, true);
        }
        GetPanleData();
        setLoading(false);
    }
    async function GetPanleData() {
        const data11 = await getData(URLDepartments);
        console.log(data11);
        setAllDepartments(data11?.data || []);
    }
    async function closeAddEdit() {
        setAddEditOpen(false)
        setEditRecord({
            departmentName: "",
            departmentCode: "",
            id: "",
        });
    }
    useEffect(() => {
        GetPanleData();
    }, [])

    const columns: any = [
        {
            title: "Department Name",
            dataIndex: "departmentName",
            key: "departmentName",
            ellipsis: true,
        },
        {
            title: "Department Code",
            dataIndex: "departmentCode",
            key: "departmentCode",
            ellipsis: true,
        },

        {
            title: "Action",
            dataIndex: "",
            key: "x",
            width: 100,
            render: (_: any, record: any) => (
                <div className='flex ml-2 gap-4'>
                    <FiEdit2 className='primarytext cursor-pointer' onClick={() => {
                        setEditRecord(record);
                        setAddEditOpen(true)
                    }} />
                    <Popconfirm
                        title="Delete the task"
                        description="Are you sure to delete this item ?"
                        icon={<QuestionCircleOutlined style={{ color: "red" }} />}
                        onConfirm={async () => {
                            await deleteData(`${URLDepartments}/${record.id}`, "SettingsDrawer");
                            GetPanleData();
                        }}
                        placement="leftBottom"
                    >
                        <RiDeleteBin4Line size={15} className='primarytext cursor-pointer' />
                    </Popconfirm>
                </div>
            ),
        },
    ];

    return (
        <>
            <Button className='fatbutton' type='primary' icon={<PlusOutlined />} onClick={() => setAddEditOpen(true)}>Add</Button>
            <Table
                key={"departments"}
                tableLayout="fixed"
                loading={loading}
                virtual
                size='middle'
                className="mt-[5px]"
                rowClassName={(_, index) => index % 2 === 0 ? "table-row-light" : "table-row-dark"}
                rowKey={"id"}
                columns={columns}
                dataSource={allDepartments}
                pagination={false}
                // onChange={(_, __, ___, extra: any) =>
                //     setFilterData(extra?.currentDataSource)
                // }
                scroll={{ y: 380, x: 500 }}
                footer={() => (
                    <div className="font-semibold">
                        {`Total Records :  ${allDepartments?.length || 0}`}
                    </div>
                )}
            />
            <RFormWithDrawer
                title={editRecord?.id ? "Edit Department" : "Add Department"}
                open={addEditOpen}
                closePanle={closeAddEdit}
                record={editRecord}
                onSubmit={PostPanelData}
                loading={loading}
                formConfig={formConfig}
                buttonText={editRecord?.id ? "Update" : "Submit"}
                drawerId={"departmentsform"}
            />
        </>
    )
}

export default Departments
