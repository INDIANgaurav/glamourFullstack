import React, { useEffect, useState } from 'react'
import { deleteData, getData } from '../../../Shared/ReusableCalls/ReusableCalls';
import { UrlAdmin, URLDepartments, UrlUsers } from '../../../Shared/Constants/constants';
import { Avatar, Button, Popconfirm, Table } from 'antd';
import { ImportOutlined, PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { BadgeCheck, Power, UserX } from 'lucide-react';
import dayjs from 'dayjs';
import AddUsers from './AddUsers';
import { AvatarBgColor, getColumnSearchProps, RDrawer, RForm } from 'windly';
import BulkAdd from './BulkAdd';
import { WarningAlert } from '../../../Shared/Reusable Funcations/ReusableFuncation';
import AddDepartmentAndManager from './AddDepartmentAndManager';
import { useContext } from 'react';
import { Context } from '../../Context/Context';

const AdminUsers = () => {
    const [loading, setLoading] = useState(false);
    const { userInformation } = useContext(Context);
    const [user, setUser] = useState([]);
    const [manager, setManager] = useState([]);
    const [addEditOpen, setAddEditOpen] = useState(false);
    const [bulkAddOpen, setBulkAddOpen] = useState(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [addDepartmentAndManagerOpen, setAddDepartmentAndManagerOpen] = useState(false);
    const [departments, setDepartments] = useState([]);
    const [tableHeight, setTableHeight] = useState<number>(window.innerHeight - 180);

    const updateTableHeight = () => {
        setTableHeight(window.innerHeight - 180);
    };
    useEffect(() => {
        window.addEventListener('resize', updateTableHeight);
        updateTableHeight();
        return () => {
            window.removeEventListener('resize', updateTableHeight);
        };
    }, []);
    async function getUsers() {
        setLoading(true);
        const data = await getData(UrlAdmin);
        if (data?.data && Array.isArray(data.data)) {
            setUser(data?.data?.filter((ele: { role: string }) => ele.role != "ADMIN"));
            const managers = data?.data?.filter((ele: { subRole: string }) => ele.subRole == "MANAGER");
            let manager2 = managers?.map((user: any) => ({ value: user.id, label: user.fullName }))
            manager2 = [...manager2, { value: userInformation?.userId, label: "Self" }];
            setManager(manager2);
        }
        setLoading(false);
    }

    React.useEffect(() => {
        getUsers();
        GetDepartments();
    }, []);

    const rowSelection = {
        selectedRowKeys,
        onChange: (selectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(selectedRowKeys);
        },
        columnWidth: 50,
    };

    const columns: any = [
        {
            title: "User Details",
            dataIndex: "fullName",
            key: "fullName",
            ...getColumnSearchProps("fullName", user, ["fullName", "email"]),
            render: (_: any, record: any) => {
                const nameParts = record?.fullName?.split(" ");
                const avatarFallback = nameParts.length > 1 ? `${nameParts[0][0]}${nameParts[1][0]}` : nameParts[0][0];
                const bgColor = AvatarBgColor(record.fullName);
                return (
                    <div className="flex items-center gap-3">
                        <Avatar
                            src={record.persona || undefined}
                            alt={record.fullName}
                            size={40}
                            style={{
                                backgroundColor: !record.persona ? bgColor : "transparent",
                                color: "#fff",
                            }}
                        >
                            {!record.persona && avatarFallback.toUpperCase()}
                        </Avatar>
                        <div>
                            <strong className=" text-sm font-semibold">{record.fullName}</strong>
                            <div className="text-gray-500 text-xs">{record.email}</div>
                        </div>
                    </div>
                );
            },
        },
        {
            title: "Verification",
            dataIndex: "isVerified",
            key: "isVerified",
            width: 150,
            render: (val: any) => {
                return (
                    <div
                        className={`px-2 py-1 inline-flex items-center rounded-full text-xs font-semibold ${val ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800 cursor-pointer'}`}
                    // onClick={() => handleVerification(val, record)}
                    >
                        <BadgeCheck className="h-4 w-4 mr-1" />
                        {val ? 'Verified' : 'Unverified'}
                    </div>
                );
            },
        },
        {
            title: "User Status",
            dataIndex: "isActive",
            key: "isActive",
            width: 120,
            sorter: (a: any, b: any) => String(a.isActive).localeCompare(String(b.isActive)),
            render: (record: any) => {
                return (
                    <div
                        className={`cursor-pointer px-2 py-1 inline-flex  items-center rounded-full text-xs font-semibold ${record ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                        onClick={async () => {
                            // const data: any = await putData(`${UrlActive}/${item.id}`, { isActive: !record, });
                            // // TODO: this is wrong data ==200 not working need to fix putData api
                            // if (data == 200) {
                            //     message.success("Saved Successfully");
                            //     getAdmins();
                            // } else {
                            //     getAdmins();
                            // }
                        }}
                    >
                        <Power className="h-4 w-4 mr-1" />
                        {record ? 'Active' : 'Inactive'}
                    </div>
                );
            },
        },
        {
            title: "Account Info",
            key: "subRole",
            dataIndex: "subRole",
            ...getColumnSearchProps("subRole", user, ["subRole", "userLimit", "lastLogin"]),
            render: (_: any, record: any) => (
                <div className="text-xs leading-5">
                    <div>Role: <span className="font-semibold">{record?.subRole || "-"}</span></div>
                    {/* <div>User Limit: <span className="font-semibold">{record?.userLimit || 0}</span></div> */}
                    <div>Last Login: <span className="text-gray-400">{record?.lastLogin || "Not Logged In Yet"}</span></div>
                </div>
            ),
        },
        {
            title: "Personal Info",
            key: "personalEmail",
            dataIndex: "personalEmail",
            render: (_: any, record: any) => (
                <div className="text-xs leading-5">
                    <div>Mobile: {record?.personalMobile || "-"}</div>
                    <div>Email: {record?.personalEmail || "-"}</div>
                    <div>Birthday: {record?.birthday ? dayjs(record?.birthday).format("DD-MM-YYYY") : "-"}</div>
                    <div>Address: {record?.personalAddress || "-"}</div>
                </div>
            ),
        },
        {
            title: "Job Info",
            key: "department",
            dataIndex: "department",
            render: (_: any, record: any) => (
                <div className="text-xs leading-5">
                    <div>Joining: {record?.joiningDate ? dayjs(record?.joiningDate).format("DD-MM-YYYY") : "-"}</div>
                    <div>Title: {record?.jobTitle || "-"}</div>
                    <div>Dept: {record?.department?.departmentName || "-"}</div>
                    <div>Designation: {record?.designation || "-"}</div>
                </div>
            ),
        },
        {
            title: "Bank Info",
            key: "salaryAccountBankName",
            dataIndex: "salaryAccountBankName",
            render: (_: any, record: any) => (
                <div className="text-xs leading-5">
                    <div>Acc No: {record?.salaryAccountNumber || "-"}</div>
                    <div>Bank: {record?.salaryAccountBankName || "-"}</div>
                    <div>IFSC: {record?.salaryAccountIfsc || "-"}</div>
                    <div>Type: {record?.salaryAccountType || "-"}</div>
                </div>
            ),
        },
        {
            title: "Action",
            dataIndex: "isActive",
            key: "isActive",
            width: 120,
            render: (_: any, record: any) => {
                return (
                    <div className="flex items-center ml-7">
                        <Popconfirm
                            title={`Delete ${record?.role == "ADMIN" ? "Admin" : "User"}`}
                            description={`Are you sure you want to delete this User. User Data also Deleted`}
                            icon={<QuestionCircleOutlined style={{ color: "red" }} />}
                            onConfirm={async () => {
                                await deleteData(`${UrlUsers}/user-delete/${record.id}`, "AdminUsers");
                                getUsers();
                            }}
                            placement="leftBottom"
                        >

                            <div className="text-red-400 hover:text-red-500 cursor-pointer">
                                <UserX className="h-5 w-5" />
                            </div>
                        </Popconfirm>
                    </div>
                );
            },
        },
    ];
    const addDepartmentAndManager = () => {
        if (selectedRowKeys?.length <= 0) {
            WarningAlert("Please select at least one user", "AdminUsers", null, true);
            return;
        }
        setAddDepartmentAndManagerOpen(true);
    }

    async function GetDepartments() {
        const data = await getData(URLDepartments);
        if (data?.data && Array.isArray(data.data)) {
            const departments = data?.data?.map((ele: { id: string, departmentName: string, departmentCode: string }) => {
                return {
                    id: ele.id,
                    departmentName: ele?.departmentName,
                    departmentCode: ele?.departmentCode,
                };
            });
            setDepartments(departments);
        }
    }
    return (
        <div id="AdminUsers">
            <Button className='fatbutton' type='primary' icon={<PlusOutlined />} onClick={() => setAddEditOpen(true)}>Add</Button>
            <Button className='fatbutton ml-1' type='primary' icon={<ImportOutlined />} onClick={() => setBulkAddOpen(true)}>Import</Button>
            <Button className='fatbutton ml-1' type='primary' onClick={addDepartmentAndManager}>Add Dep & Manager</Button>
            <Table
                key={"AdminUsers"}
                tableLayout='fixed'
                bordered={true}
                rowSelection={rowSelection}
                loading={loading}
                rowKey={"id"}
                size="middle"
                columns={columns}
                dataSource={user}
                className='mt-1'
                pagination={false}
                rowClassName={(_, index) => index % 2 === 0 ? "table-row-light" : "table-row-dark"}
                scroll={{ y: tableHeight, x: 1500 }}
                footer={() => (
                    <div className="font-semibold">
                        {`Total Records :  ${user?.length}`}
                    </div>
                )}
            />
            <AddUsers
                open={addEditOpen}
                onClose={() => setAddEditOpen(false)}
                getUsers={getUsers}
                manager={manager}
                departments={departments}
            />
            <BulkAdd
                open={bulkAddOpen}
                onClose={() => setBulkAddOpen(false)}
                getUsers={getUsers}
                users={user}
            />
            <AddDepartmentAndManager
                open={addDepartmentAndManagerOpen}
                onClose={() => setAddDepartmentAndManagerOpen(false)}
                getUsers={getUsers}
                manager={manager}
                departments={departments}
                selectedRowKeys={selectedRowKeys}
            />
        </div>
    )
}

export default AdminUsers