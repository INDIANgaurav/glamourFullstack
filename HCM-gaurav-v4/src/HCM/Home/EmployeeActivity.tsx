import { Avatar, Table } from 'antd'
import { AvatarBgColor, getColumnSearchProps } from 'windly';

const EmployeeActivity = ({ clockList }: { clockList: any }) => {

    const formatDuration = (seconds: number) => {
        const hrs = Math.floor(seconds / 3600).toString().padStart(2, "0");
        const mins = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
        const secs = (seconds % 60).toString().padStart(2, "0");
        return { hrs, mins, secs };
    };

    const columns: any = [
        {
            title: "User Details",
            dataIndex: "name",
            key: "name",
            ...getColumnSearchProps("name", clockList, ["name", "email"]),
            render: (_: any, record: any) => {
                const nameParts = record?.name?.split(" ");
                const avatarFallback = nameParts.length > 1 ? `${nameParts[0][0]}${nameParts[1][0]}` : nameParts[0][0];
                const bgColor = AvatarBgColor(record.name);
                return (
                    <div className="flex items-center gap-3">
                        <Avatar
                            src={record.persona || undefined}
                            alt={record.name}
                            size={40}
                            style={{
                                backgroundColor: !record.persona ? bgColor : "transparent",
                                color: "#fff",
                            }}
                        >
                            {!record.persona && avatarFallback.toUpperCase()}
                        </Avatar>
                        <div>
                            <strong className=" text-sm font-semibold">{record.name}</strong>
                            <div className="text-gray-500 text-xs">{record.email}</div>
                        </div>
                    </div>
                );
            },
        },
        {
            title: "Role",
            dataIndex: "subRole",
            key: "subRole",
            ...getColumnSearchProps("subRole", clockList)
        },
        // {
        //     title: "Department",
        //     dataIndex: "department",
        //     key: "department",
        //     ...getColumnSearchProps("department", clockList)
        // },
        {
            title: "Clock In",
            dataIndex: "punchInAt",
            key: "punchInAt",
            sorter: (a: any, b: any) => new Date(a.punchInAt).getTime() - new Date(b.punchInAt).getTime(),
            render: (value: string) =>
                value ? new Date(value).toLocaleString() : "-",
        },
        {
            title: "Clock Out",
            dataIndex: "punchOutAt",
            key: "punchOutAt",
            sorter: (a: any, b: any) => new Date(a.punchOutAt).getTime() - new Date(b.punchOutAt).getTime(),
            render: (value: string) =>
                value ? new Date(value).toLocaleString() : "-",
        },
        {
            title: "Working Duration",
            key: "duration",
            render: (_: any, record: any) => {
                const punchInTime = record.punchInAt ? new Date(record.punchInAt) : null;
                const punchOutTime = record.punchOutAt ? new Date(record.punchOutAt) : null;
                const durationInSeconds = punchInTime && punchOutTime ? Math.floor((punchOutTime.getTime() - punchInTime.getTime()) / 1000) : 0;
                const { hrs, mins, secs } = formatDuration(durationInSeconds);
                return (
                    <span className="font-mono primarytext"> {hrs || "00"}h {mins || "00"}m {secs || "00"}s </span>
                )
            }
        },
        {
            title: "Location",
            dataIndex: "inLocation",
            key: "inLocation",
            render: (_: any, record: any) => {
                return (
                    <div>
                        <div className="text-xs"> <span>IN:</span> <span className="font-semibold">{record?.inLocation}</span></div>
                        <div className="text-xs"> <span>OUT:</span> <span className="font-semibold">{record?.outLocation}</span></div>
                    </div>
                );
            },
            ...getColumnSearchProps("inLocation", clockList)
        },
        // {
        //     title: "Out Location",
        //     dataIndex: "outLocation",
        //     key: "outLocation",
        //     ...getColumnSearchProps("outLocation", clockList)
        // },
    ];
    return (
        <div>
            <Table
                key={"employeeActivity"}
                tableLayout="fixed"
                // loading={loading}
                bordered
                virtual
                size='middle'
                className="mt-[5px]"
                rowClassName={(_, index) => index % 2 === 0 ? "table-row-light" : "table-row-dark"}
                rowKey={(record,index) => `${record.id}-${record?.punchInAt || ''}-${index}`}
                columns={columns}
                dataSource={clockList}
                pagination={false}
                // onChange={(_, __, ___, extra: any) =>
                //     setFilterData(extra?.currentDataSource)
                // }
                scroll={{ y: 380, x: 1500 }}
                footer={() => (
                    <div className="font-semibold">
                        {`Total Records :  ${clockList?.length || 0}`}
                    </div>
                )}
            />
        </div>
    )
}

export default EmployeeActivity