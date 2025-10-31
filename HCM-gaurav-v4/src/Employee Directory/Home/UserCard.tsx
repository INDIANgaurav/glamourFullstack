import { Card, Avatar } from "antd";
import {
  Mail,
  MapPin,
  Phone,
  User,
  Users,
  Maximize2,
  Calendar,
} from "lucide-react";
import dayjs from "dayjs";
const getDepartmentColor = (department: string) => {
  const colors = {
    IT: "bg-blue-50 text-blue-600 border-blue-200",
    HR: "bg-purple-50 text-purple-600 border-purple-200",
    Finance: "bg-pink-50 text-pink-600 border-pink-200",
    Marketing: "bg-green-50 text-green-600 border-green-200",
  };
  return colors[department as keyof typeof colors] || "bg-gray-50 text-gray-600 border-gray-200"
};

const UserCard = ({
  fullName,
  address,
  department,
  jobTitle,
  personalMobile,
  email,
  employeeManagerId,
  employeeId,
  joiningDate
}: {
  fullName: string;
  address: string;
  role: string;
  department: {id:string,departmentName:string,departmentCode:string};
  jobTitle: string;
  personalMobile: string;
  email: string;
  index: number;
  personalEmail: string;
  employeeManagerId: {id:string,fullName:string};
  employeeId: string;
  joiningDate: string;
}) => (
  <Card
    hoverable
    styles={{
      body: {
        padding: "8px",
        maxHeight: "310px",
        minHeight: "310px",
      },
    }}
    className="card-body-style bg-white !rounded-sm shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-blue-300 overflow-hidden group"
  >
    <div className="p-2 border-b border-gray-100">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-x-4">
          <div className="relative">
            <Avatar src={`https://avatar.iran.liara.run/public/boy?username=${fullName}`} className="!h-16 !w-16 ring-2 ring-white shadow-md bg-gradient-to-br from-blue-500 to-blue-600 text-white font-semibold text-xs">
              {fullName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </Avatar>
            {/* <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div> */}
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></div>
          </div>
          {/* Employee Name and Title */}
          <div className="top-1 mb-1 relative">
            <h3
              title={fullName}
              className="text-md font-semibold text-gray-900 w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
            >
              {fullName}
            </h3>
            <p
              title={jobTitle}
              className="text-xs text-gray-600 mb-1 w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
            >
              {jobTitle || "NA"}
            </p>
            <span
              title={department?.departmentName || "NA"}
              className={`inline-flex truncate max-w-[100px] text-ellipsis overflow-hidden whitespace-nowrap items-center px-2.5 py-0.5 rounded-sm text-xs font-medium border ${getDepartmentColor(
                department?.departmentCode || "NA"
              )}`}
            >
              {department?.departmentCode || "NA"}
            </span>
          </div>
        </div>

        <div>
          <button className="p-1 rounded-md hover:bg-gray-100 ">
            <Maximize2 className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Professional Details */}
      <div className="space-y-2">
        <div className="flex items-center text-xs text-gray-600">
          <User className="h-4 w-4 text-gray-400 mr-3" />
          <span className="font-medium mr-2">ID:</span>
          <span
            title={employeeId || "NA"}
            className="w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
          >
            {employeeId || "NA"}
          </span>
        </div>
        <div className="flex items-center text-xs text-gray-600">
          <Mail className="h-4 w-4 text-gray-400 mr-3" />
          <span className="font-medium mr-2">Mail:</span>
          <span
            title={email || "NA"}
            className="w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
          >
            {email || "NA"}
          </span>
        </div>
        <div className="flex items-center text-xs text-gray-600">
          <Phone className="h-4 w-4 text-gray-400 mr-3" />
          <span className="font-medium mr-2">Phone:</span>
          <span
            title={personalMobile || "NA"}
            className="w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
          >
            {personalMobile || "NA"}
          </span>
        </div>

        <div className="flex items-center text-xs text-gray-600">
          <Users className="h-4 w-4 text-gray-400 mr-3" />
          <span className="font-medium mr-2">Manager:</span>
          <span
            title={employeeManagerId?.fullName || "NA"}
            className="w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
          >
            {employeeManagerId?.fullName || "NA"}
          </span>
        </div>

        <div className="flex items-center text-xs text-gray-600">
          <MapPin className="h-4 w-4 text-gray-400 mr-3" />
          <span className="font-medium mr-2">Address:</span>
          <span
            title={address || "NA"}
            className="w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
          >
            {address || "NA"}
          </span>
        </div>

        <div className="flex items-center text-xs text-gray-600">
          <Calendar className="h-4 w-4 text-gray-400 mr-3" />
          <span className="font-medium mr-2">Joined:</span>
          <span
            title={dayjs(joiningDate).format("DD-MM-YYYY") || "NA"}
            className="w-[100px] truncate text-ellipsis overflow-hidden whitespace-nowrap"
          >
            {dayjs(joiningDate).format("DD-MM-YYYY") || "NA"}
          </span>
        </div>
      </div>
    </div>

    <div className="px-1 py-2 mt-auto">
      <div className="flex gap-2">
        <button
          title={email || "NA"}
          className="flex-1 inline-flex items-center justify-center px-3 py-2 text-xs font-medium text-blue-600 bg-white border border-blue-200 rounded-md hover:bg-blue-50 hover:border-blue-300 transition-colors"
          onClick={() => window.open(`mailto:${email}`)}
        >
          <Mail className="h-4 w-4 mr-1" />
        </button>
        <button
          title={personalMobile || "NA"}
          className="flex-1 inline-flex items-center justify-center px-3 py-2 text-xs font-medium text-green-600 bg-white border border-green-200 rounded-md hover:bg-green-50 hover:border-green-300 transition-colors"
          onClick={() => window.open(`tel:${personalMobile}`)}
        >
          <Phone className="h-4 w-4 mr-1" />
        </button>
      </div>
    </div>
  </Card>
);
export default UserCard;
