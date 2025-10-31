import { RefreshCw, Edit3 } from "lucide-react";
import { TbLogin, TbLogout } from "react-icons/tb";
import { useEffect, useState } from "react";
import { Drawer, Form, Input, Button, TimePicker, message } from "antd";

export function ClockInterface({
  isProcessing,
  runningClock,
  clockInOut,
  workingTime,
}: any) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatHM = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hrs}h ${mins}m`;
  };

  const handleManualEntry = async (values: any) => {
    try {
      console.log("Manual entry values:", values);
      message.success("Manual entry saved successfully!");
      setDrawerVisible(false);
      form.resetFields();
    } catch (error) {
      console.error("Manual entry error:", error);
      message.error("Failed to save manual entry");
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-fit">
        <div className="text-center mb-6">
          <div className="text-3xl md:text-4xl font-mono font-bold text-gray-900 tracking-wider">
            {formatTime(currentTime)}
          </div>
          <div className="text-sm md:text-base text-gray-600 font-medium">
            {formatDate(currentTime)}
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <button
            onClick={clockInOut}
            disabled={isProcessing}
            className={`relative w-28 h-28 md:w-34 md:h-34 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-4 
                        ${
                          runningClock?.length > 0
                            ? "bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-red-400 disabled:to-red-500 focus:ring-red-200"
                            : "bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-emerald-400 disabled:to-emerald-500 focus:ring-emerald-200"
                        }`}
          >
            <div className="absolute inset-0 rounded-full bg-white/10"></div>
            {isProcessing ? (
              <div className="flex flex-col items-center justify-center text-white">
                <RefreshCw className="w-8 h-8 animate-spin mb-2" />
                <span className="text-sm font-semibold">Processing...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-white">
                {runningClock?.length > 0 ? (
                  <TbLogout className="w-8 h-8 mb-2" />
                ) : (
                  <TbLogin className="w-8 h-8 mb-2" />
                )}
                <span className="text-lg font-bold">
                  {runningClock?.length > 0 ? "Clock Out" : "Clock In"}
                </span>
              </div>
            )}
          </button>
        </div>

        <div className="text-center">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
              runningClock?.length > 0 ? "bg-emerald-50" : "bg-gray-50"
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${
                runningClock?.length > 0
                  ? "bg-emerald-500 animate-pulse"
                  : "bg-red-500 animate-pulse"
              }`}
            ></div>
            <span className="text-sm font-medium text-gray-700">
              {runningClock?.length > 0
                ? "Currently Clocked In"
                : "Currently Clocked Out"}
            </span>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {formatHM(workingTime?.todaySeconds)}
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                Today
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {formatHM(workingTime?.weekSeconds)}
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                This Week
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Entry Button - Same width as clock card */}
      <div className="mt-4">
        <Button
          type="primary"
          icon={<Edit3 size={16} />}
          onClick={() => setDrawerVisible(true)}
          size="large"
          style={{
            width: "100%",
            height: "48px",
            borderRadius: "12px",
            fontWeight: "600",
          }}
        >
          Manual Entry
        </Button>
      </div>

      {/* Manual Entry Drawer */}
      <Drawer
        title="Manual Check-In/Out Entry"
        placement="right"
        width={400}
        onClose={() => {
          setDrawerVisible(false);
          form.resetFields();
        }}
        open={drawerVisible}
      >
        <Form form={form} layout="vertical" onFinish={handleManualEntry}>
          <Form.Item
            label="Check In Time"
            name="checkInTime"
            rules={[{ required: true, message: "Please select check in time" }]}
          >
            <TimePicker
              className="w-full"
              format="HH:mm"
              placeholder="Select check in time"
            />
          </Form.Item>

          <Form.Item
            label="Check Out Time"
            name="checkOutTime"
            rules={[
              { required: true, message: "Please select check out time" },
            ]}
          >
            <TimePicker
              className="w-full"
              format="HH:mm"
              placeholder="Select check out time"
            />
          </Form.Item>

          <Form.Item
            label="Work Notes"
            name="workNotes"
            rules={[{ required: true, message: "Please enter work notes" }]}
          >
            <Input.TextArea rows={4} placeholder="Enter your work notes..." />
          </Form.Item>

          <div className="flex gap-3 mt-6">
            <Button
              onClick={() => {
                setDrawerVisible(false);
                form.resetFields();
              }}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              className="flex-1 bg-blue-500 hover:bg-blue-600"
            >
              Save Entry
            </Button>
          </div>
        </Form>
      </Drawer>
    </div>
  );
}
