import { Outlet } from "react-router-dom";
import Sidebar from "./TopbarAndSidebar/Sidebar";
import Topbar from "./TopbarAndSidebar/Topbar";

interface RootLayoutProps {
  children?: React.ReactNode;
  hideSidebar?: boolean;
  hideTopbar?: boolean;
}

export default function RootLayout({ children, hideSidebar = false, hideTopbar = false }: RootLayoutProps) {
  return (
    <div className="min-h-screen max-h-screen  flex flex-col overflow-hidden">
      {!hideTopbar && <Topbar />}
      <div className="flex flex-1 overflow-hidden mt-0.5">
        {!hideSidebar && <Sidebar isBootomBar={false} />}
        <div className="flex-1 overflow-y-auto">
          {children ? children : <Outlet />}
        </div>
      </div>
      {!hideSidebar && <Sidebar isBootomBar={true} />}
    </div>
  );
}
