import React, { useState } from "react";
import {
  Button,
  Form,
  Input,
  Table,
  Drawer,
  DatePicker,
  Select,
  Switch,
} from "antd";

const { TextArea } = Input;
const { Option } = Select;

const TasksTab = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [tasks, setTasks] = useState<any[]>([]);
  const [form] = Form.useForm();

  const addMemberColumn = [
    {
      title: "Task Name",
      dataIndex: "taskName",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Assign Task To",
      dataIndex: "assignTaskTo",
      filterDropdown: () => (
        <input placeholder="Search" className="border p-1 text-sm" />
      ),
    },
    {
      title: "Task Start Date",
      dataIndex: "taskStartDate",
    },
    {
      title: "Task End Date",
      dataIndex: "taskEndDate",
    },
  ];

  // On form submit inside Drawer
  const handleAddTask = (values: any) => {
    const newTask = {
      key: Date.now(),
      taskName: values.taskName,
      assignTaskTo: values.assignTaskTo,
      taskStartDate: values.taskStartDate?.format("YYYY-MM-DD"),
      taskEndDate: values.taskEndDate?.format("YYYY-MM-DD"),
    };
    setTasks((prev) => [...prev, newTask]);
    setDrawerVisible(false);
    form.resetFields();
  };

  return (
    <Form layout="vertical" autoComplete="off">
      <div>
        {/* Add Button */}
        <div className="flex items-center gap-10">
          <Button
            className="fatbutton px-5"
            type="primary"
            onClick={() => setDrawerVisible(true)}
          >
            + Add
          </Button>
        </div>

        {/* Tasks Table */}
        <div className="mt-2">
          <Table
            columns={addMemberColumn}
            dataSource={tasks}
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

      {/* Save Button under Table */}
      <Form.Item className="mt-2">
        <Button type="primary" htmlType="submit">
          Save
        </Button>
      </Form.Item>

      {/* Drawer Form */}
      <Drawer
        title="Add Task"
        placement="right"
        width={500}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleAddTask}
          autoComplete="off"
        >
          <Form.Item
            label="Task Name"
            name="taskName"
            rules={[{ required: true, message: "Please enter task name" }]}
          >
            <Input placeholder="Enter Task name" />
          </Form.Item>

          <Form.Item
            label="Task Start Date"
            name="taskStartDate"
            rules={[{ required: true, message: "Please select start date" }]}
          >
            <DatePicker className="w-full" />
          </Form.Item>

          <Form.Item
            label="Task End Date"
            name="taskEndDate"
            rules={[{ required: true, message: "Please select end date" }]}
          >
            <DatePicker className="w-full" />
          </Form.Item>

          <Form.Item
            label="Assign Task To"
            name="assignTaskTo"
            rules={[{ required: true, message: "Please select member" }]}
          >
            <Select placeholder="Select an option">
              <Option value="User1">User 1</Option>
              <Option value="User2">User 2</Option>
            </Select>
          </Form.Item>

          <Form.Item label="Allocated Task Hours" name="taskHours">
            <Input placeholder="Enter allocated hours" />
          </Form.Item>

          <Form.Item
            label="Disallow Exceeding Allocated Task Hours"
            name="disallowExceeding"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item label="Memo" name="memo">
            <TextArea placeholder="Enter memo" rows={3} />
          </Form.Item>

          <Form.Item label="Billable" name="billable" valuePropName="checked">
            <Switch />
          </Form.Item>

          <div className="flex justify-start gap-3 mt-4">
            <Button onClick={() => setDrawerVisible(false)}>Cancel</Button>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </div>
        </Form>
      </Drawer>
    </Form>
  );
};

export default TasksTab;
