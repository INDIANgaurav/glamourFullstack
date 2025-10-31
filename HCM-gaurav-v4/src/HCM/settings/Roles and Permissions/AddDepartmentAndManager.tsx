import React from 'react'
import { RFormWithDrawer } from 'windly'
import { UrlUsers } from '../../../Shared/Constants/constants'
import { patchData } from '../../../Shared/ReusableCalls/ReusableCalls'
import { SuccessAlert } from '../../../Shared/Reusable Funcations/ReusableFuncation'

const AddDepartmentAndManager = ({ open, onClose, getUsers, manager, departments, selectedRowKeys }: any) => {
    const [loading, setLoading] = React.useState(false);
    const addDepartmentAndManagerFormConfig = [
        {
            name: "departmentId", label: "Department", type: "dropdown", required: true, rules: [{ required: true, message: "Please select department" }],
            options: departments?.map((dep: { id: string, departmentName: string }) => ({ value: dep.id, label: dep.departmentName }))
        },
        {
            name: "managerId", label: "Employee Manager", type: "dropdown", required: true, rules: [{ required: true, message: "Please select employee manager" }],
            options: manager.filter((item: any) => !selectedRowKeys.includes(item.value))
        },
    ]

    const onAddDepartmentAndManagerSubmit = async (values: any) => {
        setLoading(true);
        const payload = {
            departmentId: values.departmentId,
            managerId: values.managerId,
            departmentUsers: selectedRowKeys,
            managerUsers: selectedRowKeys
        }
        const data = await patchData(UrlUsers + "/bulk", payload);
        if (data?.data) {
            SuccessAlert("Department added successfully");
            getUsers();
            onClose();
        }
        setLoading(false);
    }


    return (
        <RFormWithDrawer
            title="Add Department and Manager"
            open={open}
            loading={loading}
            closePanle={() => onClose()}
            formConfig={addDepartmentAndManagerFormConfig}
            onSubmit={onAddDepartmentAndManagerSubmit}
            size={400}
            drawerId="AddDepartmentAndManager"
        />
    )
}

export default AddDepartmentAndManager