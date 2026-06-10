import React from "react"
import DashboardHome from "./pages/dashboard-home"
import ComponentShowcasePage from "./pages/component-showcase"
import FormsShowcasePage from "./pages/forms-showcase"
import AdminPage from "./pages/admin"
import ProfilePage from "./pages/profile"

interface RemoteDashboardAppProps {
  initialState?: string
}

export function RemoteDashboardApp({ initialState }: RemoteDashboardAppProps) {
  const page = initialState || "dashboard"

  const pageMap: Record<string, React.ReactNode> = {
    dashboard: <DashboardHome />,
    "components-showcase": <ComponentShowcasePage />,
    "forms-showcase": <FormsShowcasePage />,
    "data-grid": <ComponentShowcasePage />,
    admin: <AdminPage />,
    profile: <ProfilePage />,
  }

  return <>{pageMap[page] || <DashboardHome />}</>
}

export default RemoteDashboardApp
