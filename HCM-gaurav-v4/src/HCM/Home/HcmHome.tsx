import { useContext, useEffect, useState } from "react";
import { getData, postData } from "../../Shared/ReusableCalls/ReusableCalls";
import { UrlClock, UrlLeaveBalance } from "../../Shared/Constants/constants";
import { SuccessAlert, WarningAlert } from "../../Shared/Reusable Funcations/ReusableFuncation";
import type { leaveBalanceType } from "../../Leave Manager/Home/LeaveHome";
import { ClockInterface } from "./ClockInterface";
import { DashboardCards } from "./DashboardCards";
import RecentActivity from "./RecentActivity";
import { Context } from "../Context/Context";
import EmployeeActivity from "./EmployeeActivity";
import TodayActivity from "./TodayActivity";

const HcmHome = () => {
  const { userInformation } = useContext(Context)
  const [leaveBalance, setLeaveBalance] = useState<leaveBalanceType[]>([]);
  const [deviceType, setDeviceType] = useState<"mobile" | "web">("web")
  const [isProcessing, setIsProcessing] = useState(false)
  const [ipAddress, setIpAddress] = useState<string>("");
  const [runningClock, setRunningClock] = useState<any>([]);
  const [clocks, setClocks] = useState<any>([]);
  const [clockList, setClockList] = useState<any>([]);
  const [workingTime, setWorkingTime] = useState({ todaySeconds: 0, weekSeconds: 0 });
  let location = "";

  useEffect(() => {
    if (userInformation?.role === "ADMIN") {
      getClockList();
      getLeaveBalance();
    } else if (userInformation?.role === "USER") {
      getIPAddress();
      detectDeviceType();
      getClock();
      getRunningClock();
      getCurrentLocation();
      getLeaveBalance();
    }
  }, [userInformation]);


  useEffect(() => {
    if (!clocks || clocks?.length === 0) return;

    const calcTotals = () => {
      let todaySeconds = 0;
      let weekSeconds = 0;

      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfWeek = new Date(now);
      const day = now.getDay();
      const diffToMonday = day === 0 ? 6 : day - 1;
      startOfWeek.setDate(now.getDate() - diffToMonday);
      startOfWeek.setHours(0, 0, 0, 0);

      clocks?.forEach((clock: any) => {
        const punchIn = clock.punchInAt ? new Date(clock.punchInAt) : null;
        const punchOut = clock.punchOutAt ? new Date(clock.punchOutAt) : null;
        if (punchIn) {
          let endTime = punchOut ? punchOut : new Date();
          const duration = Math.floor((endTime.getTime() - punchIn.getTime()) / 1000);
          if (punchIn >= startOfToday) {
            todaySeconds += duration;
          }
          if (punchIn >= startOfWeek) {
            weekSeconds += duration;
          }
        }
      });

      setWorkingTime({ todaySeconds, weekSeconds });
    };

    calcTotals();
    const interval = setInterval(calcTotals, 60 * 1000);

    return () => clearInterval(interval);
  }, [clocks]);

  const getClock = async () => {
    const res = await getData(UrlClock + "/clocks");
    if (res?.statusCode === 200 && res?.data) {
      setClocks(res?.data)
    }
  }
  const getRunningClock = async () => {
    const res = await getData(UrlClock + "/running-clock");
    if (res?.statusCode === 200 && res?.data) {
      setRunningClock(res?.data)
    }
  }
  const clockInOut = async () => {
    if (!location) {
      await getCurrentLocation();
      if (!location) {
        WarningAlert("Location is required to clock in/out. Please enable GPS and allow location access.", "hcmHome", null, true);
        return;
      }
    }
    setIsProcessing(true)
    const payload = { punchInIp: ipAddress, punchInDevice: deviceType, location: location }
    const isclockedOut = runningClock.length > 0;
    const isClockOut = !isclockedOut ? "/in" : "/out"
    const res = await postData(UrlClock + isClockOut, payload);
    if (res?.status === 200 || res?.status === 201) {
      getRunningClock();
      getClock();
      setRunningClock(res?.data?.data || [])
      SuccessAlert(isClockOut === "/in" ? "Clock In successfully!" : "Clock Out successfully!", "Default");
    }
    setIsProcessing(false)
  }
  const getLeaveBalance = async () => {
    const res = await getData(UrlLeaveBalance);
    if (res?.statusCode === 200 && res?.data) {
      setLeaveBalance(res?.data)
      console.log(res.data)
    }
  }
  const getClockList = async () => {
    const res = await getData(UrlClock + "/list");
    if (res?.statusCode === 200 && res?.data) {
      setClockList(res?.data)
    }
  }

  //  get device information 
  const getIPAddress = async () => {
    try {
      const response = await fetch("https://api.ipify.org?format=json")
      const data = await response.json()
      setIpAddress(data.ip)
    } catch (error) {
      console.error("Error getting IP address:", error)
    }
  }
  const detectDeviceType = () => {
    const userAgent = navigator.userAgent.toLowerCase()
    const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent)
    setDeviceType(isMobile ? "mobile" : "web")
  }
  const getCurrentLocation = (): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject("Geolocation not supported");
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          location = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
            );

            if (response?.ok) {
              const data = await response.json();
              if (data) {
                const address = data.address || {};
                const locationParts = [
                  address.office || address.building || address.house_number,
                  address.road || address.street,
                  address.neighbourhood || address.suburb,
                  address.city || address.town || address.village,
                  address.state || address.province,
                ]?.filter(Boolean);
                const formattedLocation = locationParts.slice(0, 3).join(", ") || data.display_name.split(",")[0];
                location = formattedLocation;
              }
            }
          } catch (err) {
            console.error("Error fetching address:", err);
          }

          resolve(true);
        },
        (error) => {
          console.log("Location error:", { error });
          resolve(false)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    });
  };

  return (
    <div className="container min-w-[calc(100vw-6px)] h-full px-2 py-2 PanleBGcolor" id="hcmHome">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-3 w-full">
        {/* clock ui */}
        {userInformation?.role == "USER" && (
          <ClockInterface
            isProcessing={isProcessing}
            runningClock={runningClock}
            clockInOut={clockInOut}
            workingTime={workingTime}
          />
        )}
        {userInformation?.role == "ADMIN" && (
          <TodayActivity />
        )}
        {/* dashboard cards */}
        <DashboardCards leaveBalance={leaveBalance} />
      </div>
      {/* recent activity */}
      <div className="mt-3 pb-3">
        {userInformation?.role == "USER" && <RecentActivity ipAddress={ipAddress} deviceType={deviceType} clocks={clocks} />}
        {userInformation?.role == "ADMIN" && <EmployeeActivity clockList={clockList} />}
      </div>
    </div>
  )
}

export default HcmHome









// const getCurrentLocation = () => {
//   if (navigator.geolocation) {
//     navigator.geolocation.getCurrentPosition(async (position) => {
//       const { latitude, longitude } = position.coords
//       setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
//       const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,)
//       if (response?.ok) {
//         const data = await response.json()
//         if (data && data.display_name) {
//           const address = data.address || {}
//           const locationParts = [
//             address.office || address.building || address.house_number,
//             address.road || address.street,
//             address.neighbourhood || address.suburb,
//             address.city || address.town || address.village,
//             address.state || address.province,
//           ].filter(Boolean)
//           const formattedLocation = locationParts.slice(0, 3).join(", ") || data.display_name.split(",")[0]
//           setLocation(formattedLocation)
//         }
//       }
//     },
//     )
//   }
// }
