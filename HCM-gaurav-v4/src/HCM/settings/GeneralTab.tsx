import { Button, Form, Input, Select, DatePicker, Switch, Upload } from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";

const { TextArea } = Input;

const GeneralTab = () => {
  const [form] = Form.useForm();

  const uploadProps: UploadProps = {
    beforeUpload: () => false,
  };

  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        autoComplete="off"
        className="grid grid-cols-2 gap-2 w-full"
      >
        <Form.Item
          name="clientName"
          label={
            <div className="   flex items-center justify-between w-full">
              <span className="text-sm font-medium">Client Name</span>
              <Button
                className="primarytext   "
                type="link"
                size="small"
                icon={<PlusOutlined />}
              >
                Add Client
              </Button>
            </div>
          }
          rules={[{ required: true, message: "Please select a client" }]}
        >
          <Select
            placeholder="Select"
            allowClear
            showSearch
            optionFilterProp="children"
            className="w-full"
          >
            <Select.Option value="client1">Client 1</Select.Option>
            <Select.Option value="client2">Client 2</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="projectName"
          label="Project Name"
          rules={[{ required: true, message: "Please enter project name" }]}
        >
          <Input placeholder="Enter Project Name" />
        </Form.Item>

        <Form.Item
          name="projectDescription"
          label="Project Description"
          className="col-span-2"
        >
          <TextArea rows={3} placeholder="Enter Project Description" />
        </Form.Item>

        <Form.Item
          name="projectStartDate"
          label="Project Start Date"
          rules={[{ required: true, message: "Select start date" }]}
        >
          <DatePicker className="w-full" />
        </Form.Item>

        <Form.Item
          name="projectEndDate"
          label="Project End Date"
          rules={[{ required: true, message: "Select end date" }]}
        >
          <DatePicker className="w-full" />
        </Form.Item>

        <Form.Item
          name="allocatedHours"
          label="Allocated Hours"
          rules={[{ required: true, message: "Enter allocated hours" }]}
        >
          <Input type="text" placeholder="Enter allocated hours" />
        </Form.Item>

        <Form.Item>
          <div className="flex items-center justify-between w-full mt-8">
            <span className="text-sm font-medium">Auto Approve</span>
            <Switch />
          </div>
        </Form.Item>

        <Form.Item>
          <div className="flex items-center justify-between w-full mt-8">
            <span className="text-sm font-medium">Enable Global Task</span>
            <Switch />
          </div>
        </Form.Item>

        <Form.Item>
          <div className="flex items-center justify-between w-full mt-8">
            <span className="text-sm font-medium">Billable</span>
            <Switch />
          </div>
        </Form.Item>
        <Form.Item name="attachment" label="Attachment" className="col-span-2">
          <Upload.Dragger {...uploadProps} className="p-6     ">
            <p className="ant-upload-drag-icon flex justify-center">
              <UploadOutlined style={{ fontSize: 32 }} />
            </p>
            <p className="ant-upload-text text-gray-600">
              Click or drag file to this area to upload
            </p>
            <p className="ant-upload-hint text-gray-400 text-sm">
              Support for a single or bulk upload. Strictly prohibit from
              uploading sensitive data.
            </p>
          </Upload.Dragger>
        </Form.Item>

        <Form.Item className="col-span-2">
          <Button type="primary" htmlType="submit" className="">
            Save and Continue
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default GeneralTab;
