import { Routes, Route } from 'react-router-dom'
import RootLayout from '../RootLayout'
import LeaveSettings from '../../Leave Manager/Settings/LeaveSettings'
import Dashboard from '../../Leave Manager/Dashboard/Dashboard'
import LeaveHome from '../../Leave Manager/Home/LeaveHome'
import NetworkStatusChecker from '../Network Status/NetworkStatusChecker'
import { Context } from '../Context/Context'
import { useContext } from 'react'
import Master from '../Master/Master'
import HcmHome from '../Home/HcmHome'
import EmployeeDirectory from '../../Employee Directory/Home/EmployeeDirectory'
import Settings from '../settings/Settings'
import MasterSetting from '../MasterSettings/MasterSetting'
const HcmRoutes = () => {
  const { userInformation, focusMode } = useContext(Context);

  return (
    <NetworkStatusChecker>
      <Routes>
        {userInformation?.role === "MASTER" ?
          <>
            <Route path="/*" element={<RootLayout hideTopbar={focusMode}> <Master /> </RootLayout>} />
            <Route path="/settings" element={<RootLayout  >   <MasterSetting /></RootLayout>} />
          </>
          :
          <>
            <Route path="/*" element={<RootLayout hideSidebar={true}><HcmHome /></RootLayout>} />
            {userInformation?.role == "ADMIN" ? <Route path="/settings" element={<RootLayout hideSidebar={true}>   <Settings /></RootLayout>} /> : null}
          </>
        }
        <Route path="/LM365" element={< RootLayout hideTopbar={focusMode} />} >
          <Route index element={<LeaveHome />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="settings" element={<LeaveSettings />} />
        </Route>
        <Route path="/Directory" element={< RootLayout hideTopbar={false} hideSidebar={true} />} >
          <Route index element={<EmployeeDirectory />} />
        </Route>
      </Routes>
    </NetworkStatusChecker>
  )
}
export default HcmRoutes
