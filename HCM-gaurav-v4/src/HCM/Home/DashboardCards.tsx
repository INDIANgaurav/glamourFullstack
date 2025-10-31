import { TbClock } from "react-icons/tb";
import { LiaPlaneDepartureSolid } from "react-icons/lia";
import { TbBeach } from "react-icons/tb";
import { Layers } from "lucide-react";
import type { leaveBalanceType } from "../../Leave Manager/Home/LeaveHome";

export function DashboardCards({ leaveBalance }: { leaveBalance: leaveBalanceType[] }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Out Today */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-7">
            <h3 className="text-lg font-semibold text-gray-800 ">Out Today</h3>
            <div className="p-2 extafatbgcolor rounded-lg">
              <TbBeach className="primarytext text-2xl" />
            </div>
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-2 text-center">0</div>
          <div className="text-sm text-gray-600 text-center">Employees out today</div>
        </div>

        {/* Next Holiday */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-[70px]">
            <h3 className="text-lg font-semibold text-gray-800">Next Holiday</h3>
            <div className="p-2  extafatbgcolor rounded-lg">
              <LiaPlaneDepartureSolid className="primarytext text-2xl" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-2 text-center">No data available</div>
        </div>

        {/* Task and Approvals */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Task and Approvals</h3>
            <div className="p-2 extafatbgcolor rounded-lg">
              <TbClock className="primarytext text-[22px]" />
            </div>
          </div>

          <div className="flex justify-between items-center mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-600">Tasks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-600">Approvals</div>
            </div>
          </div>
          <div className="space-y-3">
            <button className="w-full text-white font-medium py-2 px-4 rounded-lg primary">
              Action
            </button>
            <div className="text-sm text-gray-600 text-center">Tasks are waiting for you</div>
          </div>
        </div>
      </div>

      {/* Leave Balances */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Leave Balances</h3>
          <div className="p-2 extafatbgcolor rounded-lg">
            <Layers className="primarytext w-[20px] h-[20px]" />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {leaveBalance?.map((leave: any) => (
            <div className="text-center" key={leave?.id}>
              <div className="text-2xl font-bold text-gray-900 mb-1">{leave?.remainingLeaves}/{leave?.leaveTypes?.leavePerYear}</div>
              <div className="text-sm text-gray-600 font-medium">{leave?.leaveTypes?.leaveType}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
