import { Button, Input, Table } from "antd";
import {
  PlusOutlined,
  UploadOutlined,
  MenuOutlined,
  FileExcelOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useState } from "react";

interface Client {
  key: string;
  projectName: string;
  clientName: string;
  startDate: string;
  endDate: string;
  billable: string;
}

const initialData: Client[] = [
  {
    key: "1",
    projectName: "Sample Client",
    clientName: "India",
    startDate: "Haryana",
    endDate: "Gaurav",
    billable: "gaurav@example.com",
  },
];

const Projects = () => {
  const [data] = useState<Client[]>(initialData);
  const [searchText, setSearchText] = useState<Record<string, string>>({});

  const handleSearch = (
    e: React.ChangeEvent<HTMLInputElement>,
    dataIndex: string
  ) => {
    setSearchText({
      ...searchText,
      [dataIndex]: e.target.value,
    });
  };

  const filteredData = data.filter((row) =>
    Object.keys(searchText).every((key) =>
      row[key as keyof Client]
        ?.toString()
        .toLowerCase()
        .includes((searchText[key] || "").toLowerCase())
    )
  );

  const renderHeaderWithInput = (label: string, dataIndex: string) => (
    <div className="flex flex-col gap-1">
      <span className="font-medium">{label}</span>
      <Input
        placeholder="Search"
        size="small"
        onChange={(e) => handleSearch(e, dataIndex)}
        className="!h-8"
      />
    </div>
  );

  const columns = [
    {
      title: renderHeaderWithInput("Project Name", "projectName"),
      dataIndex: "projectName",
    },
    {
      title: renderHeaderWithInput("Client Name", "clientName"),
      dataIndex: "clientName",
    },
    {
      title: renderHeaderWithInput("Project Start Date", "startDate"),
      dataIndex: "startDate",
    },
    {
      title: renderHeaderWithInput("Project End Date", "endDate"),
      dataIndex: "endDate",
    },
    {
      title: renderHeaderWithInput("Billable", "billable"),
      dataIndex: "billable",
    },
  ];

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <div className="flex gap-2">
          <Button type="primary" icon={<PlusOutlined />} className="fatbutton">
            Add
          </Button>
          <Button
            type="primary"
            icon={<UploadOutlined />}
            className="fatbutton"
          >
            Add Bulk
          </Button>
          <Button type="primary" className="fatbutton">
            Archived
          </Button>
          <Button type="primary" className="fatbutton">
            Disabled
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <Input
            placeholder="Search Clients"
            prefix={<SearchOutlined className="primarytext" />}
            allowClear
            className="max-w-sm"
          />
          <div className="flex gap-3 text-lg">
            <FileExcelOutlined className="cursor-pointer primarytext" />
            <MenuOutlined className="cursor-pointer primarytext" />
          </div>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        bordered
        scroll={{ x: true }}
        pagination={{
          defaultPageSize: 5,
          showSizeChanger: true,
          pageSizeOptions: ["5", "10", "20", "50", "100"],
          showTotal: (total, range) => {
            const currentPage = Math.ceil(range[0] / (range[1] - range[0] + 1));
            const totalPages = Math.ceil(total / (range[1] - range[0] + 1));
            return `${currentPage} of ${totalPages}`;
          },
        }}
      />
    </div>
  );
};

export default Projects;
