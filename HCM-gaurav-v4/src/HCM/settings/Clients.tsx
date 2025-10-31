import {
  Button,
  Input,
  Table,
  Form,
  Select,
  Drawer,
  Tabs,
  Row,
  Col,
  Checkbox,
  Upload,
  DatePicker,
  message,
} from "antd";

const { TextArea } = Input;
const { Option } = Select;
import {
  PlusOutlined,
  UploadOutlined,
  MenuOutlined,
  FileExcelOutlined,
  SearchOutlined,
  ArrowUpOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";

interface Client {
  key?: string;
  id: string;
  companyName: string;
  companyRegistrationNumber: string;
  taxNumber: string;
  companyAddress: {
    address1: string;
    address2?: string;
    country: string;
    state: string;
    city: string;
    zipCode: string;
  };
  billingAddress: {
    sameAsCompany: boolean;
    address1?: string;
    address2?: string;
    country: string;
    state: string;
    city: string;
    zipCode?: string;
  };
  billingEmail: string;
  paymentFrequency: string;
  paymentTerms: string;
  currency: string;
  contacts: Array<{
    name: string;
    designation: string;
    email: string;
    phone: string;
    isPrimary: boolean;
  }>;
  documents: Array<{
    documentName: string;
    fileUrl: string;
    uploadedAt: string;
  }>;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const Clients = () => {
  const [data, setData] = useState<Client[]>([]);
  const [searchText, setSearchText] = useState<Record<string, string>>({});
  const [globalSearch, setGlobalSearch] = useState<string>("");

  const [form] = Form.useForm();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [contacts, setContacts] = useState<
    Array<{
      name: string;
      designation: string;
      email: string;
      phone: string;
      isPrimary: boolean;
    }>
  >([]);

  useEffect(() => {
    fetchClients();
  }, []);
  const [sameAsCompany, setSameAsCompany] = useState(false);
  const fetchClients = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        "";
      const res = await fetch("http://localhost:3000/api/v1/client", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await res.json();
      console.log("Backend response:", result); // Debug log
      if (result.success) {
        console.log("Data structure:", result.data); // Debug log
        setData(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = (
    e: React.ChangeEvent<HTMLInputElement>,
    dataIndex: string
  ) => {
    setSearchText({
      ...searchText,
      [dataIndex]: e.target.value,
    });
  };

  const filteredData = data.filter((row) => {
    // Global search filter
    const globalMatch =
      globalSearch === "" ||
      [
        row.companyName,
        row.taxNumber,
        row.companyRegistrationNumber,
        row.billingEmail,
        row.paymentTerms,
        row.paymentFrequency,
        row.currency,
        row.status,
        row.companyAddress?.address1,
        row.companyAddress?.address2,
        row.companyAddress?.country,
        row.companyAddress?.state,
        row.companyAddress?.city,
        row.companyAddress?.zipCode,
        row.billingAddress?.address1,
        row.billingAddress?.address2,
        row.billingAddress?.country,
        row.billingAddress?.state,
        row.billingAddress?.city,
        row.billingAddress?.zipCode,
        ...(row.contacts?.map((c) => c.name) || []),
        ...(row.contacts?.map((c) => c.email) || []),
        ...(row.contacts?.map((c) => c.phone) || []),
        ...(row.contacts?.map((c) => c.designation) || []),
      ].some((field) =>
        field?.toString().toLowerCase().includes(globalSearch.toLowerCase())
      );

    // Column-specific search filters
    const columnMatch = Object.keys(searchText).every((key) => {
      let value = "";
      switch (key) {
        case "companyName":
          value = row.companyName || "";
          break;
        case "taxNumber":
          value = row.taxNumber || "";
          break;
        case "companyRegistrationNumber":
          value = row.companyRegistrationNumber || "";
          break;
        case "billingEmail":
          value = row.billingEmail || "";
          break;
        case "paymentTerms":
          value = row.paymentTerms || "";
          break;
        case "paymentFrequency":
          value = row.paymentFrequency || "";
          break;
        case "currency":
          value = row.currency || "";
          break;
        case "status":
          value = row.status || "";
          break;
        case "primaryContact":
          value = row.contacts?.find((c) => c.isPrimary)?.name || "";
          break;
        case "contactEmail":
          value = row.contacts?.find((c) => c.isPrimary)?.email || "";
          break;
        case "contactPhone":
          value = row.contacts?.find((c) => c.isPrimary)?.phone || "";
          break;
        case "jobTitle":
          value = row.contacts?.find((c) => c.isPrimary)?.designation || "";
          break;
        case "companyAddress1":
          value = row.companyAddress?.address1 || "";
          break;
        case "companyAddress2":
          value = row.companyAddress?.address2 || "";
          break;
        case "companyCountry":
          value = row.companyAddress?.country || "";
          break;
        case "companyState":
          value = row.companyAddress?.state || "";
          break;
        case "companyCity":
          value = row.companyAddress?.city || "";
          break;
        case "companyZip":
          value = row.companyAddress?.zipCode || "";
          break;
        case "billingAddress1":
          value = row.billingAddress?.address1 || "";
          break;
        case "billingAddress2":
          value = row.billingAddress?.address2 || "";
          break;
        case "billingCountry":
          value = row.billingAddress?.country || "";
          break;
        case "billingState":
          value = row.billingAddress?.state || "";
          break;
        case "billingCity":
          value = row.billingAddress?.city || "";
          break;
        case "billingZip":
          value = row.billingAddress?.zipCode || "";
          break;
        default:
          value = "";
      }
      return value
        .toString()
        .toLowerCase()
        .includes((searchText[key] || "").toLowerCase());
    });

    return globalMatch && columnMatch;
  });
  const renderHeaderWithInput = (label: string, dataIndex: string) => (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        <span className="font-medium">{label}</span>
        <ArrowUpOutlined style={{ fontSize: "10px" }} />
      </div>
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
      title: renderHeaderWithInput("Company Name", "companyName"),
      dataIndex: "companyName",
      key: "companyName",
      width: 180,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Tax Number", "taxNumber"),
      dataIndex: "taxNumber",
      key: "taxNumber",
      width: 140,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput(
        "Registration No",
        "companyRegistrationNumber"
      ),
      dataIndex: "companyRegistrationNumber",
      key: "companyRegistrationNumber",
      width: 150,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Company Address 1", "companyAddress1"),
      dataIndex: ["companyAddress", "address1"],
      key: "companyAddress1",
      width: 160,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Company Address 2", "companyAddress2"),
      dataIndex: ["companyAddress", "address2"],
      key: "companyAddress2",
      width: 160,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Company Country", "companyCountry"),
      dataIndex: ["companyAddress", "country"],
      key: "companyCountry",
      width: 140,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Company State", "companyState"),
      dataIndex: ["companyAddress", "state"],
      key: "companyState",
      width: 130,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Company City", "companyCity"),
      dataIndex: ["companyAddress", "city"],
      key: "companyCity",
      width: 120,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Company Zip", "companyZip"),
      dataIndex: ["companyAddress", "zipCode"],
      key: "companyZip",
      width: 110,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Billing Address 1", "billingAddress1"),
      dataIndex: ["billingAddress", "address1"],
      key: "billingAddress1",
      width: 160,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Billing Address 2", "billingAddress2"),
      dataIndex: ["billingAddress", "address2"],
      key: "billingAddress2",
      width: 160,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Billing Country", "billingCountry"),
      dataIndex: ["billingAddress", "country"],
      key: "billingCountry",
      width: 140,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Billing State", "billingState"),
      dataIndex: ["billingAddress", "state"],
      key: "billingState",
      width: 130,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Billing City", "billingCity"),
      dataIndex: ["billingAddress", "city"],
      key: "billingCity",
      width: 120,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Billing Zip", "billingZip"),
      dataIndex: ["billingAddress", "zipCode"],
      key: "billingZip",
      width: 110,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Billing Email", "billingEmail"),
      dataIndex: "billingEmail",
      key: "billingEmail",
      width: 180,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Payment Terms", "paymentTerms"),
      dataIndex: "paymentTerms",
      key: "paymentTerms",
      width: 140,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Payment Frequency", "paymentFrequency"),
      dataIndex: "paymentFrequency",
      key: "paymentFrequency",
      width: 150,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Currency", "currency"),
      dataIndex: "currency",
      key: "currency",
      width: 100,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Status", "status"),
      dataIndex: "status",
      key: "status",
      width: 120,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Primary Contact", "primaryContact"),
      render: (_: any, record: Client) => {
        const primaryContact = record.contacts?.find((c) => c.isPrimary);
        return (
          <div
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {primaryContact?.name || "No contact"}
          </div>
        );
      },
      key: "primaryContact",
      width: 150,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Contact Email", "contactEmail"),
      render: (_: any, record: Client) => {
        const primaryContact = record.contacts?.find((c) => c.isPrimary);
        return (
          <div
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {primaryContact?.email || "No email"}
          </div>
        );
      },
      key: "contactEmail",
      width: 180,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Contact Phone", "contactPhone"),
      render: (_: any, record: Client) => {
        const primaryContact = record.contacts?.find((c) => c.isPrimary);
        return (
          <div
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {primaryContact?.phone || "No phone"}
          </div>
        );
      },
      key: "contactPhone",
      width: 140,
      ellipsis: true,
    },
    {
      title: renderHeaderWithInput("Job Title", "jobTitle"),
      render: (_: any, record: Client) => {
        const primaryContact = record.contacts?.find((c) => c.isPrimary);
        return (
          <div
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {primaryContact?.designation || "No designation"}
          </div>
        );
      },
      key: "jobTitle",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right" as const,
      render: (_: any, record: Client) => (
        <div className="flex gap-2 justify-center">
          <EditOutlined
            className="fatbutton cursor-pointer primarytext"
            onClick={() => handleEditClient(record)}
            title="Edit Client"
          />
          <DeleteOutlined
            className="fatbutton cursor-pointer primarytext"
            onClick={() => handleDeleteClient(record.id)}
            title="Delete Client"
          />
        </div>
      ),
    },
  ];

  const handleAddClient = async (values: any) => {
    try {
      console.log("➕ Creating new client with form values:", values);

      // Transform form data to match backend structure
      const payload = {
        general: {
          companyName: values.companyName,
          companyRegistrationNumber: values.regNo,
          taxNumber: values.taxNo,
          companyAddress: {
            address1: values.address1,
            address2: values.address2,
            country: values.country1,
            state: values.state1,
            city: values.city1,
            zipCode: values.zipCode1,
          },
          billingAddress: {
            sameAsCompany: sameAsCompany,
            address1: sameAsCompany ? values.address1 : values.address3,
            address2: sameAsCompany ? values.address2 : values.address4,
            country: sameAsCompany ? values.country1 : values.country2,
            state: sameAsCompany ? values.state1 : values.state2,
            city: sameAsCompany ? values.city1 : values.city2,
            zipCode: sameAsCompany ? values.zipCode1 : values.zipCode2,
          },
          billingEmail: values.billingEmail,
          paymentFrequency: values.paymentFreq,
          paymentTerms: values.paymentTerms,
          currency: values.currency,
        },
      };

      console.log("📦 Payload being sent:", JSON.stringify(payload, null, 2));

      // First create general client info
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        "";

      console.log("🔑 Token found:", token ? "Yes" : "No");
      console.log("🌐 API URL:", "http://localhost:3000/api/v1/client/general");
      console.log("🚀 Starting create client request...");

      const res = await fetch("http://localhost:3000/api/v1/client/general", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      console.log("📡 Create response status:", res.status);
      console.log("📡 Create response ok:", res.ok);

      const result = await res.json();
      console.log("📋 Create result:", result);

      if (res.ok && result.success) {
        console.log("✅ Client created successfully!");
        const clientId = result.data.id;
        console.log("🆔 New client ID:", clientId);

        // Then add contacts if provided
        if (values.contactName || values.contactEmail) {
          console.log("👤 Adding contacts to client...");
          const contactPayload = {
            contacts: [
              {
                name: values.contactName,
                designation: values.jobTitle,
                email: values.contactEmail,
                phone: values.phone,
                isPrimary: true,
              },
            ],
          };

          console.log("👤 Contact payload:", contactPayload);

          const contactRes = await fetch(
            `http://localhost:3000/api/v1/client/${clientId}/contacts`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify(contactPayload),
            }
          );

          console.log("👤 Contact response status:", contactRes.status);
          const contactResult = await contactRes.json();
          console.log("👤 Contact result:", contactResult);
        }

        setDrawerVisible(false);
        form.resetFields();
        fetchClients(); // Refresh the data
        message.success("Client added successfully!");
      } else {
        console.log("❌ Client creation failed");
        console.log("❌ Response status:", res.status);
        console.log("❌ Result:", result);
        message.error(
          result.message || "Failed to add client. Please try again."
        );
      }
    } catch (err) {
      console.error("💥 Create client error:", err);
      console.error("💥 Error type:", err.name);
      console.error("💥 Error message:", err.message);
      message.error("Error adding client. Please check your connection.");
    }
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    // Pre-fill form with client data
    form.setFieldsValue({
      companyName: client.companyName,
      taxNo: client.taxNumber,
      regNo: client.companyRegistrationNumber,
      address1: client.companyAddress?.address1,
      address2: client.companyAddress?.address2,
      country1: client.companyAddress?.country,
      state1: client.companyAddress?.state,
      city1: client.companyAddress?.city,
      zipCode1: client.companyAddress?.zipCode,
      address3: client.billingAddress?.address1,
      address4: client.billingAddress?.address2,
      country2: client.billingAddress?.country,
      state2: client.billingAddress?.state,
      city2: client.billingAddress?.city,
      zipCode2: client.billingAddress?.zipCode,
      billingEmail: client.billingEmail,
      paymentFreq: client.paymentFrequency,
      paymentTerms: client.paymentTerms,
      currency: client.currency,
      contactName: client.contacts?.[0]?.name,
      jobTitle: client.contacts?.[0]?.designation,
      contactEmail: client.contacts?.[0]?.email,
      phone: client.contacts?.[0]?.phone,
    });
    setSameAsCompany(client.billingAddress?.sameAsCompany || false);
    setDrawerVisible(true);
  };

  const handleDeleteClient = async (clientId: string) => {
    if (window.confirm("Are you sure you want to delete this client?")) {
      try {
        const token = localStorage.getItem("token") || localStorage.getI;
        localStorage.getItem("token") ||
          localStorage.getItem("authToken") ||
          "";

        console.log("🔑 Token found:", token ? "Yes" : "No");
        console.log(
          "🌐 API URL:",
          `http://localhost:3000/api/v1/client/${clientId}`
        );

        // Add timeout to prevent hanging
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
          console.log("⏰ Request timeout after 10 seconds");
          controller.abort();
        }, 10000); // 10 second timeout

        console.log("🚀 Starting fetch request...");
        const res = await fetch(
          `http://localhost:3000/api/v1/client/${clientId}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        clearTimeout(timeoutId);
        console.log("✅ Fetch completed successfully");

        console.log("📡 Response status:", res.status);
        console.log("📡 Response ok:", res.ok);

        if (res.ok) {
          const result = await res.json();
          console.log("✅ Delete result:", result);

          if (result.success) {
            setData((prev) => prev.filter((client) => client.id !== clientId));
            message.success("Client deleted successfully!");
          } else {
            console.log("❌ Backend returned success: false");
            message.error(
              result.message || "Failed to delete client. Please try again."
            );
          }
        } else {
          console.log("❌ Response not ok, status:", res.status);
          const errorResult = await res.json().catch(() => ({}));
          console.log("❌ Error result:", errorResult);
          message.error(
            errorResult.message || `Delete failed with status: ${res.status}`
          );
        }
      } catch (err) {
        console.error("💥 Delete error:", err);
        console.error("💥 Error type:", err.name);
        console.error("💥 Error message:", err.message);

        if (err.name === "AbortError") {
          message.error(
            "Request timeout - Server is taking too long to respond"
          );
        } else if (err.message.includes("fetch")) {
          message.error("Network error - Cannot connect to server");
        } else {
          message.error(
            "Error connecting to server. Please check your connection."
          );
        }
      }
    }
  };

  const handleAddContact = async (values: any) => {
    try {
      // Get the client ID from editing client or selected client
      const clientId = editingClient?.id;
      if (!clientId) {
        message.error("Please select a client first");
        return;
      }

      const contactPayload = {
        contacts: [
          {
            name: values.contactName,
            designation: values.designation,
            email: values.contactEmail,
            phone: values.phone,
            isPrimary: true,
          },
        ],
      };

      console.log("📞 Adding contact with payload:", contactPayload);

      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        "";

      const res = await fetch(
        `http://localhost:3000/api/v1/client/${clientId}/contacts`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(contactPayload),
        }
      );

      const result = await res.json();

      if (res.ok && result.success) {
        setDrawerVisible(false);
        form.resetFields();

        // Update the specific client's contacts in the data without changing order
        setData((prevData) =>
          prevData.map((client) =>
            client.id === clientId
              ? {
                  ...client,
                  contacts: [
                    ...(client.contacts || []),
                    {
                      name: values.contactName,
                      designation: values.designation,
                      email: values.contactEmail,
                      phone: values.phone,
                      isPrimary: true,
                    },
                  ],
                }
              : client
          )
        );

        message.success("Contact added successfully!");
      } else {
        message.error(result.message || "Failed to add contact");
      }
    } catch (err) {
      console.error("Contact add error:", err);
      message.error("Error adding contact. Please check your connection.");
    }
  };

  const handleUpdateClient = async (values: any) => {
    if (!editingClient) return;

    try {
      // Create the full payload structure for PUT request
      const payload = {
        general: {
          companyName: values.companyName,
          companyRegistrationNumber: values.regNo,
          taxNumber: values.taxNo,
          companyAddress: {
            address1: values.address1,
            address2: values.address2,
            country: values.country1,
            state: values.state1,
            city: values.city1,
            zipCode: values.zipCode1,
          },
          billingAddress: {
            sameAsCompany: sameAsCompany,
            address1: sameAsCompany ? values.address1 : values.address3,
            address2: sameAsCompany ? values.address2 : values.address4,
            country: sameAsCompany ? values.country1 : values.country2,
            state: sameAsCompany ? values.state1 : values.state2,
            city: sameAsCompany ? values.city1 : values.city2,
            zipCode: sameAsCompany ? values.zipCode1 : values.zipCode2,
          },
          billingEmail: values.billingEmail,
          paymentFrequency: values.paymentFreq,
          paymentTerms: values.paymentTerms,
          currency: values.currency,
        },
      };

      console.log("🔄 Updating client with payload:", payload);
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        "";

      console.log("🔑 Token found:", token ? "Yes" : "No");
      console.log(
        "🌐 API URL:",
        `http://localhost:3000/api/v1/client/${editingClient.id}`
      );
      console.log("🚀 Starting update request...");

      const res = await fetch(
        `http://localhost:3000/api/v1/client/${editingClient.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload.general),
        }
      );

      console.log("📡 Update response status:", res.status);
      console.log("📡 Update response ok:", res.ok);

      console.log("Update response:", res);
      const result = await res.json();

      console.log("📋 Update result:", result);

      if (res.ok && result.success) {
        setDrawerVisible(false);
        form.resetFields();
        setEditingClient(null);
        fetchClients(); // Refresh the data
        message.success("Client updated successfully!");
      } else {
        console.log("❌ Update failed:", result);
        message.error(
          result.message || "Failed to update client. Please try again."
        );
      }
    } catch (err) {
      console.error("💥 Update error:", err);
      console.error("💥 Error type:", err.name);
      console.error("💥 Error message:", err.message);
      message.error("Error updating client. Please check your connection.");
    }
  };
  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <div className="flex gap-2">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="fatbutton"
            onClick={() => setDrawerVisible(true)}
          >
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
        </div>

        <div className="flex items-center gap-4">
          <Input
            placeholder="Search Clients"
            prefix={<SearchOutlined className="primarytext" />}
            allowClear
            className="max-w-sm"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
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
        rowKey={(record, index) =>
          record.key || index?.toString() || Math.random().toString()
        }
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

      <Drawer
        title={editingClient ? "Edit Client" : "Add Client"}
        placement="right"
        width={820}
        onClose={() => {
          setDrawerVisible(false);
          setEditingClient(null);
          form.resetFields();
        }}
        open={drawerVisible}
      >
        <Tabs defaultActiveKey="1" className="mb-6">
          {/* ------------------------ GENERAL TAB ------------------------ */}
          <Tabs.TabPane tab="General" key="1">
            <Form
              layout="vertical"
              form={form}
              onFinish={editingClient ? handleUpdateClient : handleAddClient}
            >
              <Row gutter={10}>
                <Col span={12}>
                  <Form.Item
                    label="Company Name"
                    name="companyName"
                    rules={[
                      { required: true, message: "Please enter company name" },
                    ]}
                  >
                    <Input placeholder="Enter company name" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Tax Number" name="taxNo">
                    <Input placeholder="Enter tax number" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Company Registration Number" name="regNo">
                    <Input placeholder="Enter registration number" />
                  </Form.Item>
                </Col>
              </Row>

              <div className="flex w-full items-center justify-between  ">
                <h1 className="w-1/2">Company Address</h1>

                <label className="flex w-1/2 justify-between items-center gap-2 mt-3">
                  <h1>Billing Address</h1>
                  <span>Same as Company Address</span>
                  <Checkbox
                    type="checkbox"
                    name="sameAsCompany"
                    checked={sameAsCompany}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setSameAsCompany(checked);

                      // If checked, copy company address values to billing address fields
                      if (checked) {
                        const currentValues = form.getFieldsValue();
                        form.setFieldsValue({
                          address3: currentValues.address1, // billing address1 = company address1
                          address4: currentValues.address2, // billing address2 = company address2
                          country2: currentValues.country1, // billing country = company country
                          state2: currentValues.state1, // billing state = company state
                          city2: currentValues.city1, // billing city = company city
                          zipCode2: currentValues.zipCode1, // billing zip = company zip
                        });
                      }
                    }}
                  />
                </label>
              </div>

              <Row gutter={10}>
                {/* Company Address Column */}
                <Col span={12}>
                  <Form.Item label="Address Line 1" name="address1">
                    <Input placeholder="Enter company address line 1" />
                  </Form.Item>
                </Col>
                {/* Billing Address Column */}
                <Col span={12}>
                  <Form.Item label="Address Line 1" name="address3">
                    <Input
                      placeholder="Enter billing address line 1"
                      disabled={sameAsCompany}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item label="Address Line 2" name="address2">
                    <Input placeholder="Enter company address line 2" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Address Line 2" name="address4">
                    <Input
                      placeholder="Enter billing address line 2"
                      disabled={sameAsCompany}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label="Country"
                    name="country1"
                    rules={[
                      {
                        required: true,
                        message: "Please select company country",
                      },
                    ]}
                  >
                    <Select placeholder="Select company country">
                      <Option value="IN">India</Option>
                      <Option value="US">USA</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Country"
                    name="country2"
                    rules={[
                      {
                        required: !sameAsCompany,
                        message: "Please select billing country",
                      },
                    ]}
                  >
                    <Select
                      placeholder="Select billing country"
                      disabled={sameAsCompany}
                    >
                      <Option value="IN">India</Option>
                      <Option value="US">USA</Option>
                    </Select>
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label="State"
                    name="state1"
                    rules={[
                      { required: true, message: "Please enter company state" },
                    ]}
                  >
                    <Input placeholder="Enter company state" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="State"
                    name="state2"
                    rules={[
                      {
                        required: !sameAsCompany,
                        message: "Please enter billing state",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter billing state"
                      disabled={sameAsCompany}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item label="City" name="city1">
                    <Input placeholder="Enter company city" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="City" name="city2">
                    <Input
                      placeholder="Enter billing city"
                      disabled={sameAsCompany}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item label="Zip Code" name="zipCode1">
                    <Input placeholder="Enter company zip code" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Zip Code" name="zipCode2">
                    <Input
                      placeholder="Enter billing zip code"
                      disabled={sameAsCompany}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Billing Email" name="billingEmail">
                    <Input placeholder="Enter Billing Email" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item label="Payment Frequency" name="paymentFreq">
                    <Select placeholder="Select payment frequency">
                      <Option value="monthly">Monthly</Option>
                      <Option value="quarterly">Quarterly</Option>
                      <Option value="yearly">Yearly</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Payment Terms" name="paymentTerms">
                    <Input placeholder="Net 30 / Net 45 / etc" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Currency" name="currency">
                    <Select placeholder="Select currency">
                      <Option value="INR">INR</Option>
                      <Option value="USD">USD</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <div className="flex justify-start gap-3 mt-3">
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
              </div>
            </Form>
          </Tabs.TabPane>

          {/* ------------------------ CONTACTS TAB ------------------------ */}
          <Tabs.TabPane tab="Contacts" key="2">
            <Form layout="vertical" form={form} onFinish={handleAddContact}>
              <Row gutter={20}>
                <Col span={12}>
                  <Form.Item
                    label="Contact Name"
                    name="contactName"
                    rules={[
                      { required: true, message: "Please enter contact name" },
                    ]}
                  >
                    <Input placeholder="Enter contact name" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Designation" name="designation">
                    <Input placeholder="Enter designation" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Contact Email"
                    name="contactEmail"
                    rules={[
                      { required: true, message: "Please enter contact email" },
                      {
                        type: "email",
                        message: "Please enter a valid email address",
                      },
                    ]}
                  >
                    <Input placeholder="Enter contact email" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Phone Number" name="phone">
                    <Input placeholder="Enter phone number" />
                  </Form.Item>
                </Col>
              </Row>
              <div className="flex justify-end gap-3 mt-6">
                <Button onClick={() => setDrawerVisible(false)}>Cancel</Button>
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
              </div>
            </Form>
          </Tabs.TabPane>

          {/* ------------------------ DOCUMENT TAB ------------------------ */}
          <Tabs.TabPane tab="Document" key="3">
            <Form
              layout="vertical"
              form={form}
              onFinish={editingClient ? handleUpdateClient : handleAddClient}
            >
              <Row gutter={20}>
                <Col span={12}>
                  <Form.Item label="Document Type" name="docType">
                    <Select placeholder="Select document type">
                      <Option value="invoice">Invoice</Option>
                      <Option value="contract">Contract</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Document Number" name="docNo">
                    <Input placeholder="Enter document number" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Issue Date" name="issueDate">
                    <DatePicker className="w-full" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Expiry Date" name="expiryDate">
                    <DatePicker className="w-full" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Upload File" name="upload">
                    <Upload.Dragger beforeUpload={() => false}>
                      <p>Click or drag file here</p>
                    </Upload.Dragger>
                  </Form.Item>
                </Col>
              </Row>
              <div className="flex justify-end gap-3 mt-6">
                <Button onClick={() => setDrawerVisible(false)}>Cancel</Button>
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
              </div>
            </Form>
          </Tabs.TabPane>
        </Tabs>
      </Drawer>
    </div>
  );
};

export default Clients;
