import { useEffect, useState } from 'react'
import { UrlPublicHolidays } from '../../../Shared/Constants/constants';
import { deleteData, getData, postData, putData } from '../../../Shared/ReusableCalls/ReusableCalls';
import { FiEdit2, RFormWithDrawer, RiDeleteBin4Line, type FormFieldConfig } from 'windly';
import { Button, Popconfirm, Table } from 'antd';
import { PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { SuccessAlert, WarningAlert } from '../../../Shared/Reusable Funcations/ReusableFuncation';
import dayjs from 'dayjs';
const PublicHolidays = () => {
    const [publicHolidays, setPublicHolidays] = useState([]);
    const [loading, setLoading] = useState({ form: false, table: false });
    const [addEditOpen, setAddEditOpen] = useState(false);
    const [editRecord, setEditRecord] = useState({ holidayName: "", holidayDate: "", color: "", id: "", });
    const formConfig: FormFieldConfig[] = [
        { label: "Holiday Name", name: "holidayName", type: "text", rules: [{ required: true, message: "Please enter the Holiday Name" }] },
        { label: "Holiday Date", name: "holidayDate", type: "date", rules: [{ required: true, message: "Please enter the Holiday Date" }] },
    ];
    const GetPanleData = async () => {
        setLoading({ form: false, table: true });
        const res = await getData(UrlPublicHolidays);
        if (res?.statusCode === 200 && res?.data) {
            setPublicHolidays(res?.data)
        }
        setLoading({ form: false, table: false });
    }
    const PostPanelData = async (val: { holidayName: string, holidayDate: string, holidayType: string }) => {
        setLoading({ form: true, table: false });
        let res;
        if (editRecord && editRecord?.id) {
            res = await putData(`${UrlPublicHolidays}/${editRecord?.id}`, val, false, true);
        } else {
            res = await postData(UrlPublicHolidays, val, true);
        }
        if (res?.status == 200 || res?.status == 201) {
            await SuccessAlert("Saved Successfully", "publicHolidaysform");
            closeAddEdit();
        } else {
            WarningAlert(res, "publicHolidaysform", null, true, true);
        }
        GetPanleData();
        setLoading({ form: false, table: false });
    }
    async function closeAddEdit() {
        setAddEditOpen(false)
        setEditRecord({ holidayName: "", holidayDate: "", color: "", id: "", });
    }
    useEffect(() => {
        GetPanleData();
    }, []);

    const columns = [
        {
            title: "Holiday Name",
            dataIndex: "holidayName",
            key: "holidayName",
            ellipsis: true,
        },
        {
            title: "Holiday Date",
            dataIndex: "holidayDate",
            key: "holidayDate",
            ellipsis: true,
            render: (text: any) => dayjs(text).format("DD-MM-YYYY"),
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
                            await deleteData(`${UrlPublicHolidays}/${record.id}`, "SettingsDrawer");
                            GetPanleData();
                        }}
                        placement="leftBottom"
                    >
                        <RiDeleteBin4Line size={15} className='primarytext cursor-pointer' />
                    </Popconfirm>
                </div>
            ),
        },
    ]

    return (
        <>
            <Button className='fatbutton' type='primary' icon={<PlusOutlined />} onClick={() => setAddEditOpen(true)}>Add</Button>
            <Table
                key={"unit"}
                tableLayout="fixed"
                loading={loading.table}
                virtual
                className='mt-[5px]'
                size='middle'
                rowClassName={(_, index) => index % 2 === 0 ? "table-row-light" : "table-row-dark"}
                rowKey={"id"}
                columns={columns}
                dataSource={publicHolidays}
                pagination={false}
                // onChange={(_, __, ___, extra: any) =>
                //     setFilterData(extra?.currentDataSource)
                // }
                scroll={{ y: 380, x: "max-content" }}
                footer={() => (
                    <div className="font-semibold">
                        {`Total Records :  ${publicHolidays?.length || 0}`}
                    </div>
                )}
            />
            <RFormWithDrawer
                title={editRecord?.id ? "Edit Public Holiday" : "Add Public Holiday"}
                open={addEditOpen}
                closePanle={closeAddEdit}
                record={editRecord}
                onSubmit={PostPanelData}
                loading={loading.form}
                formConfig={formConfig}
                buttonText={editRecord?.id ? "Update" : "Submit"}
                drawerId={"publicHolidaysform"}
            />
        </>
    )
}

export default PublicHolidays