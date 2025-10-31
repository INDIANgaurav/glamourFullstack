import { Route, Routes } from 'react-router-dom'
import Login from '../Login/Login'
import NoInternet from '../Network Status/NoInternet'
import NetworkStatusChecker from '../Network Status/NetworkStatusChecker'
import ForgotPassword from '../Login/ForgotPassword'
import ResetPassword from '../Login/ResetPassword'

const PublicRoutes = () => {
    return (
        <NetworkStatusChecker>
            <Routes>
                <Route path="/*" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/no-internet" element={<NoInternet />} />
            </Routes>
        </NetworkStatusChecker>
    )
}

export default PublicRoutes