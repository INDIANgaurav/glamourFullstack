import { Globe, Monitor, Smartphone } from 'lucide-react';
import { CheckmarkCircleRegular, DismissCircleRegular, HistoryRegular } from '@fluentui/react-icons';
import { Typography } from "antd";
const { Text } = Typography

const RecentActivity = ({ ipAddress, deviceType, clocks }: { ipAddress: string, deviceType: "mobile" | "web", clocks: any[] }) => {
    const formatDuration = (seconds: number) => {
        const hrs = Math.floor(seconds / 3600).toString().padStart(2, "0");
        const mins = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
        const secs = (seconds % 60).toString().padStart(2, "0");
        return `${hrs}:${mins}:${secs}`;
    };
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 md:p-4">
            <div className="flex items-center justify-between mb-4">
                <div className="text-lg font-semibold text-gray-800  flex items-center gap-1">
                    <HistoryRegular className="primarytext text-[20px] mt-0.5 font-semibold" />Recent Activity
                </div>
                <div className="hidden md:flex gap-5">
                    <div className="inline-flex items-center gap-2 primarytext text-xs">
                        <Globe className="w-3 h-3" />
                        <span>IP: {ipAddress || "Getting IP..."}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 primarytext text-xs">
                        {deviceType === "mobile" ? <Smartphone className="w-3 h-3" /> : <Monitor className="w-3 h-3" />}
                        <span>{deviceType === "mobile" ? "Mobile" : "Web"}</span>
                    </div>
                </div>
            </div>
            {clocks?.length > 0 ? (
                <div className="grid gap-4">
                    {clocks?.map((clock: any) => {
                        const punchInTime = clock.punchInAt ? new Date(clock.punchInAt) : null;
                        const punchOutTime = clock.punchOutAt ? new Date(clock.punchOutAt) : null;
                        const durationInSeconds = punchInTime && punchOutTime ? Math.floor((punchOutTime.getTime() - punchInTime.getTime()) / 1000) : 0;
                        const formattedDuration = formatDuration(durationInSeconds);
                        return (
                            <div className="flex flex-col gap-1 bg-gray-100 p-2 rounded-lg w-full">
                                <div className="flex justify-between items-center">
                                    <span className="font-medium">
                                        {punchInTime?.toLocaleDateString("en-US", {
                                            weekday: "short",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </span>
                                    <Text type="secondary" className="text-xs">
                                        {punchInTime?.toLocaleDateString()} {punchInTime?.toLocaleTimeString()}
                                    </Text>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <div className="flex items-center gap-1">
                                        <CheckmarkCircleRegular className="text-green-500" />
                                        <span>Clock In:</span>
                                    </div>
                                    <span>{punchInTime?.toLocaleTimeString()}</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <div className="flex items-center gap-1">
                                        <DismissCircleRegular className="text-red-500" />
                                        <span>Clock Out:</span>
                                    </div>
                                    <span>
                                        {punchOutTime ? punchOutTime.toLocaleTimeString() : <Text type="secondary">Running</Text>}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="font-medium">Working Duration:</span>
                                    <span className="font-mono text-[#1677ff]">{formattedDuration}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            ) : (
                <div className="text-gray-500 text-center py-8">No recent activity available</div>
            )}
        </div>
    )
}

export default RecentActivity