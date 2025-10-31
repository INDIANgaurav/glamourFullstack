import { useState } from "react";
import { Select } from "antd";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { ArrowsAltOutlined, FilterOutlined } from "@ant-design/icons";
import { createPortal } from "react-dom";
import { useEffect } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const departmentColors = ["#4dc9f6", "#f67019", "#00a950", "#a100ff"];
const locationColors = ["#36a2eb", "#ff6384", "#4bc0c0", "#ffcd56"];

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const labels = [
  "Comp Off",
  "Out of Office",
  "Professional",
  "PTO",
  "Sick",
  "Vacation",
];

const ChartCard = ({
  title,
  children,
}: {
  title: string;
  children: (expanded: boolean) => React.ReactNode;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);



  return (
    <>
      {/* Collapsed View */}
      <div className="shadow bg-white p-3 w-full  h-[280px] relative flex flex-col transition-all duration-300 ">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-black">{title}</p>
          <div className="flex items-center gap-2">
            <FilterOutlined

              className=" primarytext  transition-all cursor-pointer"
            />
            <ArrowsAltOutlined
              onClick={() => setIsExpanded(true)}

              className=" primarytext  transition-all cursor-pointer"
            />
          </div>
        </div>
        <div className="flex-1">{children(false)}</div>
      </div>

      {isExpanded &&
        createPortal(
          <div className="fixed mb-20 inset-0 z-50  bg-white shadow h-screen overflow-hidden  bg-opacity-60 flex items-center justify-center">
            <div className="   rounded-lg shadow-lg p-4 w-[90%] h-[90%] overflow-auto relative">
              <div className="flex justify-between items-center mb-2">
                <p className="text-base font-medium"> {title} </p>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-sm hover:text-black transition-all text-black"
                >
                  Close
                </button>
              </div>
              <div className=" w-[800px] m-auto mb-10 h-[600px] overflow-hidden ">{children(true)}</div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

const Dashboard = () => {
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "#1e3a8a";
    setTheme(storedTheme);
  }, []);
  const [theme, setTheme] = useState("#1e3a8a");
  const [year, setYear] = useState("2025");
  const [quarter, setQuarter] = useState("");
  const [month, setMonth] = useState("");
  const [week, setWeek] = useState("");
  const [option, setOption] = useState("");

  const getDepartmentData = () => {
    switch (month) {
      case "January":
        return {
          labels,
          datasets: [
            {
              label: "Finance",
              data: [1, 0, 1, 2, 1, 1],
              backgroundColor: departmentColors[0],
            },
            {
              label: "HR",
              data: [0, 0, 2, 1, 1, 2],
              backgroundColor: departmentColors[1],
            },
            {
              label: "IT",
              data: [1, 1, 0, 3, 1, 1],
              backgroundColor: departmentColors[2],
            },
          ],
        };
      case "February":
        return {
          labels,
          datasets: [
            {
              label: "Finance",
              data: [3, 1, 0, 1, 2, 0],
              backgroundColor: departmentColors[0],
            },
            {
              label: "HR",
              data: [2, 0, 1, 0, 2, 1],
              backgroundColor: departmentColors[1],
            },
            {
              label: "IT",
              data: [0, 1, 0, 4, 3, 2],
              backgroundColor: departmentColors[2],
            },
          ],
        };
      default:
        return {
          labels,
          datasets: [
            {
              label: "Finance",
              data: [2, 1, 0, 3, 2, 2],
              backgroundColor: departmentColors[0],
            },
            {
              label: "HR",
              data: [0, 0, 7, 3, 1, 4],
              backgroundColor: departmentColors[1],
            },
            {
              label: "IT",
              data: [1, 1, 0, 10, 2, 3],
              backgroundColor: departmentColors[2],
            },
          ],
        };
    }
  };

  const getLocationData = () => {
    switch (month) {
      case "January":
        return {
          labels,
          datasets: [
            {
              label: "California",
              data: [0, 1, 2, 4, 2, 1],
              backgroundColor: locationColors[0],
            },
            {
              label: "Germany",
              data: [1, 0, 1, 5, 1, 2],
              backgroundColor: locationColors[1],
            },
            {
              label: "Singapore",
              data: [0, 2, 1, 3, 0, 1],
              backgroundColor: locationColors[2],
            },
          ],
        };
      case "February":
        return {
          labels,
          datasets: [
            {
              label: "California",
              data: [1, 0, 3, 2, 2, 3],
              backgroundColor: locationColors[0],
            },
            {
              label: "Germany",
              data: [2, 1, 3, 4, 1, 1],
              backgroundColor: locationColors[1],
            },
            {
              label: "Singapore",
              data: [1, 1, 2, 5, 2, 0],
              backgroundColor: locationColors[2],
            },
          ],
        };
      default:
        return {
          labels,
          datasets: [
            {
              label: "California",
              data: [1, 0, 3, 2, 2, 3],
              backgroundColor: locationColors[0],
            },
            {
              label: "Germany",
              data: [1, 1, 4, 5, 3, 2],
              backgroundColor: locationColors[1],
            },
            {
              label: "Singapore",
              data: [2, 1, 3, 8, 1, 0],
              backgroundColor: locationColors[2],
            },
          ],
        };
    }
  };

  const getDoughnutDept = () => ({
    labels: ["Finance", "HR", "IT", "Marketing"],
    datasets: [
      {
        data: month === "January" ? [10, 15, 55, 20] : [16, 18, 45, 21],
        backgroundColor: departmentColors,
      },
    ],
  });

  const getDoughnutLoc = () => ({
    labels: ["California", "Germany", "Singapore", "Switzerland"],
    datasets: [
      {
        data: month === "January" ? [22, 26, 30, 22] : [18, 29, 29, 24],
        backgroundColor: locationColors,
      },
    ],
  });

  const getWeekdaysByDept = () => ({
    labels: weekdays,
    datasets: [
      {
        label: "Finance",
        data: month === "January" ? [1, 1, 2, 1, 2] : [2, 2, 2, 2, 2],
        backgroundColor: departmentColors[0],
      },
      {
        label: "HR",
        data: month === "January" ? [1, 0, 3, 0, 1] : [0, 2, 5, 1, 3],
        backgroundColor: departmentColors[1],
      },
      {
        label: "IT",
        data: month === "January" ? [3, 2, 1, 2, 1] : [5, 5, 0, 3, 3],
        backgroundColor: departmentColors[2],
      },
    ],
  });

  const getWeekdaysByLocation = () => ({
    labels: weekdays,
    datasets: [
      {
        label: "California",
        data: month === "January" ? [1, 0, 1, 2, 1] : [0, 0, 0, 3, 3],
        backgroundColor: locationColors[0],
      },
      {
        label: "Germany",
        data: month === "January" ? [1, 2, 1, 0, 1] : [0, 5, 2, 0, 3],
        backgroundColor: locationColors[1],
      },
      {
        label: "Singapore",
        data: month === "January" ? [2, 1, 0, 1, 0] : [5, 2, 0, 1, 0],
        backgroundColor: locationColors[2],
      },
    ],
  });

  const barOptions = (axisLabels: string[], expanded = false) => ({
    responsive: true,
    plugins: {
      legend: {
        display: expanded,
        position: "top" as const,
        labels: {
          color: "black",
        },
      },
      title: { display: false },
    },
    scales: {
      x: {
        type: "category" as const,
        ticks: {
          maxRotation: 0,
          minRotation: 0,
          color: "black",
          callback: function (value: any) {
            const label = axisLabels[value];
            return expanded
              ? label
              : label.length > 8
                ? label.slice(0, 8) + "..."
                : label;
          },
        },
      },
      y: {
        ticks: {
          color: "black",
        },
      },
    },
  });

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
  };

  const renderLegend = (labels: string[], colors: string[]) => (
    <div className="space-y-1 text-sm">
      {labels.map((label, idx) => (
        <div key={label} className="flex items-center gap-2">
          <div
            className="w-3 h-3"
            style={{ backgroundColor: colors[idx] }}
          ></div>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-1 bg-gray-100 w-full">
      <div className="flex gap-2 items-center mb-2 md:flex-row flex-col">
        <Select
          showSearch
          value={year}
          onChange={(value) => setYear(value)}
          className="w-full"
        >
          <Select.Option value="2025">2025</Select.Option>
          <Select.Option value="2024">2024</Select.Option>
        </Select>
        <Select
          showSearch
          value={quarter}
          onChange={(value) => setQuarter(value)}
          className="w-full"
        >
          <Select.Option value="">Select Quarter</Select.Option>
          <Select.Option value="Q1">Q1</Select.Option>
          <Select.Option value="Q2">Q2</Select.Option>
          <Select.Option value="Q3">Q3</Select.Option>
          <Select.Option value="Q4">Q4</Select.Option>
        </Select>
        <Select
          showSearch
          value={month}
          onChange={(value) => setMonth(value)}
          className="w-full"
        >
          <Select.Option value="">Select Month</Select.Option>
          <Select.Option value="January">January</Select.Option>
          <Select.Option value="February">February</Select.Option>
          <Select.Option value="March">March</Select.Option>
        </Select>
        <div className="flex gap-2 w-full">
          <Select
            showSearch
            value={week}
            onChange={(value) => setWeek(value)}
            className="w-full"
          >
            <Select.Option value="">Select Week</Select.Option>
            <Select.Option value="Week 1">Week 1</Select.Option>
            <Select.Option value="Week 2">Week 2</Select.Option>
            <Select.Option value="Week 3">Week 3</Select.Option>
            <Select.Option value="Week 4">Week 4</Select.Option>
          </Select>
          <FilterOutlined className="text-xl primarytext" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        <ChartCard title="Time-off Type by Department">
          {(expanded) => (
            <Bar
              data={getDepartmentData()}
              options={barOptions(labels, expanded)}
            />
          )}
        </ChartCard>

        <ChartCard title="Time-off Type by Location">
          {(expanded) => (
            <Bar
              data={getLocationData()}
              options={barOptions(labels, expanded)}
            />
          )}
        </ChartCard>

        <ChartCard title="Weekdays Time-off by Department">
          {(expanded) => (
            <Bar
              data={getWeekdaysByDept()}
              options={barOptions(weekdays, expanded)}
            />
          )}
        </ChartCard>

        <ChartCard title="Absence Rate by Department">
          {(expanded) => (
            <div className="flex items-center justify-between h-full">
              <div className="w-1/2 h-2/3">
                <Doughnut data={getDoughnutDept()} options={doughnutOptions} />
              </div>
              {renderLegend(
                ["Finance", "HR", "IT", "Marketing"],
                departmentColors
              )}
            </div>
          )}
        </ChartCard>

        <ChartCard title="Absence Rate by Location">
          {(expanded) => (
            <div className="flex items-center justify-between h-full">
              <div className="w-1/2 h-2/3">
                <Doughnut data={getDoughnutLoc()} options={doughnutOptions} />
              </div>
              {renderLegend(
                ["California", "Germany", "Singapore", "Switzerland"],
                locationColors
              )}
            </div>
          )}
        </ChartCard>

        <ChartCard title="Weekdays Time-off by Location">
          {(expanded) => (
            <Bar
              data={getWeekdaysByLocation()}
              options={barOptions(weekdays, expanded)}
            />
          )}
        </ChartCard>
      </div>
    </div>
  );
};

export default Dashboard;
