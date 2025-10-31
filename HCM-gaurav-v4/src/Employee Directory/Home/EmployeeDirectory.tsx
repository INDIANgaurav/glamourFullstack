import { useEffect, useState } from "react";
import { SearchOutlined, SettingOutlined, TeamOutlined, } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Input, Menu, Select, Spin } from "antd";
import UserCard from "./UserCard";
import { getData } from "../../Shared/ReusableCalls/ReusableCalls";
import { URL_AllUsers } from "../../Shared/Constants/constants";
import { ClearFilterIcon } from "@fluentui/react-icons-mdl2";
const { Option } = Select;

type MenuItem = Required<MenuProps>["items"][number];

const EmployeeDirectory = () => {
  const [current, setCurrent] = useState("All");
  const [loading, setLoading] = useState(false);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [user, setUser] = useState([]);
  const [selectedLetter, setSelectedLetter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [nameSearch, setNameSearch] = useState("");
  const [selectedJobTitle, setSelectedJobTitle] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const cities = [
    ...new Set(
      user.map((emp: { address: string }) => emp?.address)?.filter(Boolean)
    ),
  ];
  const jobTitles = [
    ...new Set(
      user.map((emp: { jobTitle: string }) => emp?.jobTitle)?.filter(Boolean)
    ),
  ];

  const items: MenuItem[] = [
    {
      label: "All",
      key: "All",
      onClick: () => setSelectedLetter("All"),
    },
    {
      label: "A",
      key: "A",
      onClick: () => setSelectedLetter("A"),
    },
    {
      label: "B",
      key: "B",
      onClick: () => setSelectedLetter("B"),
    },
    {
      key: "C",
      label: "C",
      onClick: () => setSelectedLetter("C"),
    },
    {
      label: "D",
      key: "D",
      onClick: () => setSelectedLetter("D"),
    },
    {
      label: "E",
      key: "E",
      onClick: () => setSelectedLetter("E"),
    },
    {
      label: "F",
      key: "F",
      onClick: () => setSelectedLetter("F"),
    },
    { label: "G", key: "G", onClick: () => setSelectedLetter("G") },
    { label: "H", key: "H", onClick: () => setSelectedLetter("H") },
    { label: "I", key: "I", onClick: () => setSelectedLetter("I") },
    { label: "J", key: "J", onClick: () => setSelectedLetter("J") },
    { label: "K", key: "K", onClick: () => setSelectedLetter("K") },
    { label: "L", key: "L", onClick: () => setSelectedLetter("L") },
    { label: "M", key: "M", onClick: () => setSelectedLetter("M") },
    { label: "N", key: "N", onClick: () => setSelectedLetter("N") },
    { label: "O", key: "O", onClick: () => setSelectedLetter("O") },
    { label: "P", key: "P", onClick: () => setSelectedLetter("P") },
    { label: "Q", key: "Q", onClick: () => setSelectedLetter("Q") },
    { label: "R", key: "R", onClick: () => setSelectedLetter("R") },
    { label: "S", key: "S", onClick: () => setSelectedLetter("S") },
    { label: "T", key: "T", onClick: () => setSelectedLetter("T") },
    { label: "U", key: "U", onClick: () => setSelectedLetter("U") },
    { label: "V", key: "V", onClick: () => setSelectedLetter("V") },
    { label: "W", key: "W", onClick: () => setSelectedLetter("W") },
    { label: "X", key: "X", onClick: () => setSelectedLetter("X") },
    { label: "Y", key: "Y", onClick: () => setSelectedLetter("Y") },
    { label: "Z", key: "Z", onClick: () => setSelectedLetter("Z") },
    {
      label: (
        <div>
          <SettingOutlined />
        </div>
      ),
      key: "settings",
    },
    {
      label: (
        <div onClick={() => {
          setSelectedLetter("All");
          setSelectedJobTitle("");
          setSelectedCity("");
          setSearchTerm("");
          setNameSearch("");
        }}>
          <ClearFilterIcon />
        </div>
      ),
      key: "clear",
    },
  ];
  const onClick: MenuProps["onClick"] = (e) => {
    console.log("click ", e);
    setCurrent(e.key);
  };

  useEffect(() => {
    if (user.length > 0) {
      const filtered = user.filter((employee: { id: string, fullName: string, role: string, department: string, jobTitle: string, personalMobile: string, email: string, avatar: string, address: string }) => {
        const matchesLetter =
          selectedLetter === "All" ||
          employee?.fullName?.charAt(0)?.toUpperCase() === selectedLetter;
        const matchesSearch =
          employee?.fullName
            ?.toLowerCase()
            ?.includes(searchTerm?.toLowerCase()) ||
          employee?.role?.toLowerCase()?.includes(searchTerm?.toLowerCase());
        const matchesNameSearch = employee?.fullName
          ?.toLowerCase()
          ?.includes(nameSearch?.toLowerCase());
        const matchesJobTitle =
          !selectedJobTitle || employee?.jobTitle === selectedJobTitle;
        const matchesCity = !selectedCity || employee?.address === selectedCity;

        return (
          matchesLetter &&
          matchesSearch &&
          matchesNameSearch &&
          matchesJobTitle &&
          matchesCity
        );
      });
      setFilteredEmployees(filtered);
    }
  }, [
    user,
    selectedLetter,
    searchTerm,
    nameSearch,
    selectedJobTitle,
    selectedCity,
  ]);
  async function getUsers() {
    setLoading(true);
    const data = await getData(URL_AllUsers);
    if (data?.data && Array.isArray(data.data)) {
      const employees = data?.data?.map((ele: { id: string, fullName: string, role: string, department: string, jobTitle: string, personalMobile: string, email: string, avatar: string, address: string, personalEmail: string, employeeManager: string, employeeManagerId: string, employeeId: string, joiningDate: string }) => {
        return {
          id: ele.id,
          fullName: ele?.fullName,
          role: ele?.role,
          department: ele?.department,
          jobTitle: ele?.jobTitle,
          personalMobile: ele?.personalMobile,
          joiningDate: ele?.joiningDate,
          email: ele?.email,
          avatar: '',
          address: ele?.address,
          personalEmail: ele?.personalEmail,
          employeeManager: ele?.employeeManager,
          employeeManagerId: ele?.employeeManagerId,
          employeeId: ele?.employeeId,
        };
      });
      setUser(employees);
    }
    setLoading(false);
  }

  useEffect(() => {
    getUsers();
  }, []);
  return (
    <div className="w-full overflow-x-hidden px-4 py-1.5">
      <Menu
        onClick={onClick}
        selectedKeys={[current]}
        mode="horizontal"
        items={items}
        className="!bg-gray-100"
      />
      <div className="flex flex-wrap md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 py-2">
        <Input
          placeholder="Free search"
          prefix={<SearchOutlined />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex w-full"
          allowClear
        />

        <Input
          placeholder="Name search"
          prefix={<SearchOutlined />}
          value={nameSearch}
          onChange={(e) => setNameSearch(e.target.value)}
          className="flex w-full"
          allowClear
        />
        <Select
          placeholder="Job Title"
          className="flex w-full"
          value={selectedJobTitle || undefined}
          onChange={setSelectedJobTitle}
          allowClear
        >
          {jobTitles.map((jobTitle) => (
            <Option key={jobTitle} value={jobTitle}>
              {jobTitle}
            </Option>
          ))}
        </Select>
        <Select
          placeholder="Address"
          className="flex w-full"
          value={selectedCity || undefined}
          onChange={setSelectedCity}
          allowClear
        >
          {cities.map((city) => (
            <Option key={city} value={city}>
              {city}
            </Option>
          ))}
        </Select>
      </div>
      {loading ? (
        <div className="flex justify-center items-center h-screen">
          {" "}
          <Spin />
        </div>
      ) : (
        <div className="flex flex-wrap gap-y-2 gap-x-0">
          {filteredEmployees?.length > 0 ? (
            filteredEmployees?.map(
              (u: {
                id: string;
                fullName: string;
                role: string;
                department: { id: string, departmentName: string, departmentCode: string };
                jobTitle: string;
                personalMobile: string;
                email: string;
                avatar: string;
                address: string;
                personalEmail: string;
                employeeManager: string;
                employeeManagerId: { id: string; fullName: string };
                employeeId: string;
                joiningDate: string;
              }, index: number) => (
                <div className="md:px-2 w-full md:w-1/2 lg:w-1/4 xl:w-1/5" key={u.id}>
                  <UserCard {...u} index={index} />
                </div>
              )
            )
          ) : (
            <div className="text-center py-12 w-full h-screen flex flex-col justify-center items-center">
              <TeamOutlined
                className="h-12 w-12 text-gray-400 mx-auto mb-4"
                style={{ fontSize: "48px" }}
              />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No employees found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or filters.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EmployeeDirectory;
