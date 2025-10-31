import { DownloadOutlined } from '@ant-design/icons';
import React from 'react'
import { RDrawer, RUploader } from 'windly'
import { saveAs } from "file-saver";
import ExcelJS from "exceljs";
import { SuccessAlert, WarningAlert } from '../../../Shared/Reusable Funcations/ReusableFuncation';
import { ConfirmAlerts } from '../../../Shared/Alert Message/ConfirmAlerts';
import { postData } from '../../../Shared/ReusableCalls/ReusableCalls';
import { UrlUsers } from '../../../Shared/Constants/constants';
import { Spin } from 'antd';


const BulkAdd = ({ open, onClose, getUsers, users }: any) => {
  const [loading, setloading] = React.useState(false);
  const [isConfirmAlert, setIsConfirmAlert] = React.useState(false);
  const [usersData, setUsersData] = React.useState<any>([]);
  const requiredKeysUser = [
    { uploadedKey: "Full Name", convertedKey: "fullName", required: true, type: "string" },
    { uploadedKey: "Email", convertedKey: "email", required: true, type: "string" },
    { uploadedKey: "Role", convertedKey: "subRole", required: true, type: "list", listValues: ["USER", "HR", "MANAGER"] },
    { uploadedKey: "Password", convertedKey: "password", required: true, type: "string" },
    { uploadedKey: "Personal Mobile", convertedKey: "personalMobile", required: false, type: "number" },
    { uploadedKey: "Personal Email", convertedKey: "personalEmail", required: false, type: "string" },
    { uploadedKey: "Birthday", convertedKey: "birthday", required: false, type: "date" },
    { uploadedKey: "Personal Address", convertedKey: "personalAddress", required: false, type: "string" },
    { uploadedKey: "Joining Date", convertedKey: "joiningDate", required: false, type: "date" },
    { uploadedKey: "Office Address", convertedKey: "officeAddress", required: false, type: "string" },
    { uploadedKey: "Job Title", convertedKey: "jobTitle", required: false, type: "string" },
    // { uploadedKey: "Employee Manager Id", convertedKey: "employeeManagerId", required: false, type: "number" },
    // { uploadedKey: "Department", convertedKey: "department", required: false, type: "string" },
    { uploadedKey: "Employee Id", convertedKey: "employeeId", required: false, type: "number" },
    { uploadedKey: "Designation", convertedKey: "designation", required: false, type: "string" },
    { uploadedKey: "Domain", convertedKey: "domain", required: false, type: "string" },
    { uploadedKey: "Aadhaar Card", convertedKey: "aadhaarCard", required: false, type: "string" },
    { uploadedKey: "Pan Card", convertedKey: "panCard", required: false, type: "string" },
    { uploadedKey: "Documents", convertedKey: "documents", required: false, type: "string" },
    { uploadedKey: "Salary Account Number", convertedKey: "salaryAccountNumber", required: false, type: "string" },
    { uploadedKey: "Salary Account Ifsc", convertedKey: "salaryAccountIfsc", required: false, type: "string" },
    { uploadedKey: "Salary Account Bank Name", convertedKey: "salaryAccountBankName", required: false, type: "string" },
    { uploadedKey: "Salary Account Branch", convertedKey: "salaryAccountBranch", required: false, type: "string" },
    { uploadedKey: "Salary Account Holder Name", convertedKey: "salaryAccountHolderName", required: false, type: "string" },
    { uploadedKey: "Salary Account Type", convertedKey: "salaryAccountType", required: false, type: "string" },
    { uploadedKey: "Salary Account Balance", convertedKey: "salaryAccountBalance", required: false, type: "number" }
  ];

  async function downloadExcelUserTemplate(name: string) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("User Template");
    worksheet.columns = requiredKeysUser.map(col => ({ header: col.uploadedKey, key: col.uploadedKey, width: 25 }));
    for (let i = 2; i <= 500; i++) {
      requiredKeysUser.forEach((col, index) => {
        const cell = worksheet.getCell(`${String.fromCharCode(65 + index)}${i}`);

        if (col.type === "list" && col.listValues) {
          cell.dataValidation = {
            type: "list",
            allowBlank: !col.required,
            formulae: [`"${col.listValues.join(",")}"`],
            showErrorMessage: true,
            errorTitle: "Invalid Value",
            error: `Please select one of: ${col.listValues.join(", ")}`
          };
        } else if (col.type === "number") {
          cell.dataValidation = {
            type: "decimal",
            allowBlank: !col.required,
            operator: "greaterThanOrEqual",
            formulae: [0],
            showErrorMessage: true,
            errorTitle: "Invalid Number",
            error: "Please enter a valid number."
          };
        } else if (col.type === "date") {
          cell.dataValidation = {
            type: "date",
            allowBlank: !col.required,
            showErrorMessage: true,
            formulae: [new Date(1900, 0, 1), new Date(9999, 11, 31)],
            errorTitle: "Invalid Date",
            error: "Please enter a valid date."
          };
        } else {
          cell.dataValidation = {
            type: "textLength",
            allowBlank: !col.required,
            operator: "greaterThan",
            formulae: [0],
            showErrorMessage: true,
            errorTitle: "Invalid Text",
            error: "Please enter a valid text."
          };
        }
      });
    }
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    saveAs(blob, `${name}.xlsx`);
  }
  const handleAddUsers = async () => {
    setloading(true);
    onClose();
    setIsConfirmAlert(false);
    try {
      for (let i = 0; i < usersData.length; i++) {
        await postData(UrlUsers + '/signup', usersData[i], true).catch(err => {
          console.error("Error adding user:", usersData[i], err);
          WarningAlert(`Failed to add user: ${usersData[i].email || usersData[i].fullName}`);
        });
        if ((i + 1) % 50 === 0) {
          await new Promise(res => setTimeout(res, 500));
        }
      }
      SuccessAlert("Users added successfully");
      getUsers();
    } catch (error) {
      console.error("Error adding users:", error);
      WarningAlert("Some users could not be added.");
    } finally {
      setloading(false);
    }
  }
  const handleUploadSuccess = async (val: any) => {
    setUsersData(val);
    setTimeout(() => {
      setIsConfirmAlert(true);
    }, 1200);
    return true;
  };
  return (
    <Spin spinning={loading} tip={"User Processing..."} size='large' >
      <RDrawer
        title="Create a user master"
        open={open}
        closePanle={onClose}
        drawerId="bulkAddUsers"
        size={'500px'}
        customActions={
          <>
            <DownloadOutlined title='User Upload Template' className="!text-white cursor-pointer"
              onClick={() => downloadExcelUserTemplate("User Upload Template")}
            />
          </>
        }
      >
        <div id="bulkAddUsersUpload">
          <RUploader
            requiredKeys={requiredKeysUser}
            onUploadSuccess={handleUploadSuccess}
            isOpen={open}
            SuccessAlert={SuccessAlert}
            WarningAlert={WarningAlert}
          />
        </div>
        {isConfirmAlert && (
          <ConfirmAlerts
            type={"question"}
            text={"File is uploaded successfully are you want to add users?"}
            successText={"Deleted Successfully"}
            id={`#bulkAddUsersUpload`}
            onConfirm={() => { handleAddUsers() }}
            onCancel={() => { setIsConfirmAlert(false); onClose() }}
          />
        )}
      </RDrawer>
    </Spin>
  )
}

export default BulkAdd