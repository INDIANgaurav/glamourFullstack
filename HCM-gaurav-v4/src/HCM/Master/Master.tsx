import React, { useState } from 'react'
import { Avatar, Button, Popconfirm, Table } from 'antd';
import { PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { deleteData, getData } from '../../Shared/ReusableCalls/ReusableCalls';
import { UrlAdmin, UrlUsers } from '../../Shared/Constants/constants';
import { BadgeCheck, Power, UserX, } from 'lucide-react';
import dayjs from 'dayjs';
import AddAdmin from './AddAdmin';
import { AvatarBgColor } from 'windly';
const Master = () => {

    const [loading, setLoading] = useState(false);
    const [admins, setAdmins] = useState([]);
    const [userdata, setUserData] = useState([]);
    const [openDrawer, setOpenDrawer] = useState(false);
    const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);

    async function getAdmins() {
        setLoading(true);
        const data = await getData(UrlAdmin);
        if (Array.isArray(data?.data)) {
            setAdmins(data.data.filter((ele: { role: string }) => ele.role == "ADMIN"));
            setUserData(data.data.filter((ele: { role: string }) => ele.role != "ADMIN"));
        }
        setLoading(false);
    }

    React.useEffect(() => {
        getAdmins();
    }, []);

    const handleExpand = (expanded: boolean, record: any) => {
        setExpandedRowKeys(expanded ? [record?.id] : []);
    };

    const columns: any = [
        {
            title: "User Details",
            dataIndex: "fullName",
            key: "fullName",
            // ...getColumnSearchProps("fullName", allusers),
            render: (_: any, record: any) => {
                const nameParts = record.fullName.split(" ");
                const avatarFallback = nameParts.length > 1
                    ? `${nameParts[0][0]}${nameParts[1][0]}` : nameParts[0][0];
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
        // {
        //     title: "User Limit",
        //     dataIndex: "userLimit",
        //     key: "userLimit",
        //     NoFilters: "Yes",
        //     ...getColumnSearchProps("userLimit", allusers),
        //     render: (item: any, record: any) => {
        //         return (
        //             <div className="flex items-center justify-around">
        //                 {record?.role == "ADMIN" ? (
        //                     <>
        //                         <div
        //                             className={`flex gap-2 px-2 py-1 rounded-md ${item < 0 ? "bg-red-500 px-4 py-2 text-white font-bold" : "text-gray-700"
        //                                 }`}
        //                         >
        //                             <Users className={`h-5 w-5 ${item < 0 ? 'text-white' : 'text-gray-400'}`} />
        //                             {item}
        //                             {record?.definedUserLimit ? `/${record?.definedUserLimit}` : ""}
        //                         </div>
        //                     </>
        //                 ) : (
        //                     <>
        //                         <span>User</span> <span></span>
        //                     </>
        //                 )}
        //             </div>
        //         );
        //     },
        // },
        {
            title: "Verification",
            dataIndex: "isVerified",
            key: "isVerified",
            render: (val: any) => {
                return (
                    <div
                        className={`px-2 py-1 inline-flex items-center rounded-full text-xs font-semibold ${val
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800 cursor-pointer'
                            }`}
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
            NoFilters: "Yes",
            sorter: (a: any, b: any) =>
                String(a.isActive).localeCompare(String(b.isActive)),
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
            title: "Last Login",
            dataIndex: "lastLogin",
            key: "lastLogin",
            NoFilters: "Yes",
            render: (item: any) => {
                if (!item) return <div className="text-gray-400">Not Logged In Yet</div>;
                return (
                    <div className="text-gray-600"> {dayjs(item).format("MMMM D, YYYY h:mm A")} </div>
                );
            },
        },
        {
            title: "Action",
            dataIndex: "isActive",
            key: "isActive",
            NoFilters: "Yes",
            render: (_: any, record: any) => {
                return (
                    <div className="flex items-center ml-7">
                        <Popconfirm
                            title={`Delete ${record?.role == "ADMIN" ? "Admin" : "User"}`}
                            description={`Are you sure you want to delete this ${record?.role == "ADMIN" ? "Admin" : "User"
                                }. ${record?.role == "ADMIN" ? "Admin" : "User"
                                } Data also Deleted`}
                            icon={<QuestionCircleOutlined style={{ color: "red" }} />}
                            onConfirm={async () => {
                                await deleteData(`${UrlUsers}/user-delete/${record.id}`, "Master");
                                getAdmins();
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
    const expandedRowRender = (e: any) => {
        const data = userdata?.filter((ele: any) => e?.id === ele?.adminId);
        const columns: any = [
            {
                title: "User Details",
                dataIndex: "fullName",
                key: "fullName",
                render: (_: any, record: any) => {
                    const nameParts = record.fullName.split(" ");
                    const avatarFallback = nameParts.length > 1
                        ? `${nameParts[0][0]}${nameParts[1][0]}` : nameParts[0][0];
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
                                    // fontWeight: "bold",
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
                title: "User Status",
                dataIndex: "isActive",
                key: "isActive",
                NoFilters: "Yes",
                sorter: (a: any, b: any) =>
                    String(a.isActive).localeCompare(String(b.isActive)),
                render: (record: any) => {
                    return (
                        <div
                            className={`cursor-pointer px-2 py-1 inline-flex  items-center rounded-full text-xs font-semibold ${record
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                                }`}

                            onClick={async () => {
                                // const data: any = await putData(`${UrlActive}/${item.id}`, {
                                //     isActive: !record,
                                // });
                                // if (data == 200) {
                                //     SuccessAlert("Saved Successfully", 'default');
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
                title: "Last Login",
                dataIndex: "lastLogin",
                key: "lastLogin",
                NoFilters: "Yes",
                render: (item: any) => {
                    if (!item) return <div className="text-gray-400">Not Logged In Yet</div>;
                    return (
                        <div className="text-gray-600">{dayjs(item).format("MMMM D, YYYY h:mm A")}</div>
                    );
                },
            },
        ];
        if (!data || data.length === 0) {
            return <div className="text-center font-semibold">User Not Found</div>;
        }
        return <Table size={"small"} rowKey={"id"} columns={columns} dataSource={data} />;
    };
    return (
        <div id="Master">
            <div className="flex justify-between items-center p-4 rounded-md shadow-md ">
                <div className="text-2xl font-semibold">
                    User Management
                </div>
                <Button
                    type='primary'
                    icon={<PlusOutlined />}
                    onClick={() => setOpenDrawer(true)}
                    className="fatbutton"
                >
                    Add Admin
                </Button>
            </div>
            <Table
                size={"middle"}
                className="mt-2"
                key={"MasterTable"}
                loading={loading}
                rowKey={"id"}
                columns={columns}
                dataSource={admins}
                expandable={{
                    expandedRowRender,
                    expandedRowKeys,
                    onExpand: handleExpand,
                }}
                pagination={{
                    pageSize: 5,
                }}
            />
            <AddAdmin
                open={openDrawer}
                onClose={() => setOpenDrawer(false)}
                showDetaillistData={getAdmins}
            // keymake={Math.random()}
            />
        </div>
    )
}

export default Master