import { Button, Drawer, Form, Input, Select, Switch, Table } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useState } from "react";
import { FaInfoCircle } from "react-icons/fa";

const PeopleTab = () => {
  const [form] = Form.useForm();
  const [drawerForm] = Form.useForm();

  // Dummy data for dropdowns
  const projectManagers = ["Patti Fernandez", "John Doe", "Alice"];
  const observers = ["Observer 1", "Observer 2", "Observer 3"];
  const approvers = ["Project Manager", "HR", "Admin"];

  // Table Data
  const [teamMembers, setTeamMembers] = useState<any[]>([]);

  // Drawer state
  const [drawerVisible, setDrawerVisible] = useState(false);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Role",
      dataIndex: "role",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (_: any, record: any) => (
        <Button
          type="link"
          onClick={() =>
            setTeamMembers((prev) =>
              prev.filter((member) => member.key !== record.key)
            )
          }
        >
          Remove
        </Button>
      ),
    },
  ];
  const addMemberColumn = [
    {
      title: "Name",
      dataIndex: "name",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Role",
      dataIndex: "role",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Department",
      dataIndex: "department",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Manager Email",
      dataIndex: "managerEmail",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
  ];

  // Open Drawer to add new member
  const showDrawer = () => {
    drawerForm.resetFields();
    setDrawerVisible(true);
  };

  // Handle Drawer form submit
  const onDrawerFinish = (values: any) => {
    setTeamMembers((prev) => [
      ...prev,
      {
        key: Date.now(),
        ...values,
      },
    ]);
    setDrawerVisible(false);
  };

  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        autoComplete="off"
        className="grid grid-cols-2 gap-4 w-full"
      >
        {/* Existing Project Manager, Observers, Approvers form items */}
        <Form.Item
          name="projectManager"
          label={
            <>
              Project Manager <FaInfoCircle className="ml-2 primarytext" />
            </>
          }
          rules={[{ required: true, message: "Please select Project Manager" }]}
        >
          <Select
            mode="multiple"
            placeholder="Select Project Manager"
            allowClear
            showSearch
            optionFilterProp="children"
          >
            {projectManagers.map((pm) => (
              <Select.Option key={pm} value={pm}>
                {pm}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="projectObservers"
          label={
            <>
              Project Observer <FaInfoCircle className="ml-2 primarytext" />
            </>
          }
        >
          <Select
            mode="multiple"
            placeholder="Select Project Observers"
            allowClear
            showSearch
            optionFilterProp="children"
          >
            {observers.map((obs) => (
              <Select.Option key={obs} value={obs}>
                {obs}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="approvers"
          label={
            <>
              Approvers <FaInfoCircle className="ml-2 primarytext" />
            </>
          }
          rules={[{ required: true, message: "Please select approvers" }]}
        >
          <Select
            mode="multiple"
            placeholder="Select Approvers"
            allowClear
            showSearch
            optionFilterProp="children"
          >
            {approvers.map((ap) => (
              <Select.Option key={ap} value={ap}>
                {ap}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        {/* Team Members Table and Add Members Button */}
        <div className="col-span-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base font-medium">Project Team Member</span>
            <Button
              type="link"
              icon={<PlusOutlined />}
              className="font-medium primarytext"
              onClick={showDrawer}
            >
              Add Members
            </Button>
          </div>

          <Table
            columns={columns}
            dataSource={teamMembers}
            locale={{ emptyText: "No Data Available" }}
            pagination={{
              defaultPageSize: 5,
              showSizeChanger: true,
              pageSizeOptions: ["5", "10", "20", "50", "100"],
              showTotal: (total, range) => {
                const pageSize = range[1] - range[0] + 1;
                const currentPage = Math.ceil(range[0] / pageSize);
                const totalPages = Math.ceil(total / pageSize);
                return `${currentPage} of ${totalPages}`;
              },
            }}
          />
        </div>

        {/* Save Button */}
        <Form.Item className="col-span-2">
          <Button type="primary" htmlType="submit">
            Save and Continue
          </Button>
        </Form.Item>
      </Form>

      {/* Drawer for Adding New Member */}
      <Drawer
        title="Users"
        placement="right"
        onClose={() => setDrawerVisible(false)}
        visible={drawerVisible}
        width={600}
      >
        <div>
          <div className="flex items-center gap-10">
            <Button className="fatbutton px-5 " type="primary">
              + Add
            </Button>

            <div>
              <span>Select All Users </span>
              <Switch />
            </div>
          </div>

          <div className="mt-2">
            <Table
              columns={addMemberColumn}
              dataSource={teamMembers}
              locale={{ emptyText: "No Data Available" }}
              pagination={{
                defaultPageSize: 5,
                showSizeChanger: true,
                pageSizeOptions: ["5", "10", "20", "50", "100"],
                showTotal: (total, range) => {
                  const pageSize = range[1] - range[0] + 1;
                  const currentPage = Math.ceil(range[0] / pageSize);
                  const totalPages = Math.ceil(total / pageSize);
                  return `${currentPage} of ${totalPages}`;
                },
              }}
            />
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default PeopleTab;
