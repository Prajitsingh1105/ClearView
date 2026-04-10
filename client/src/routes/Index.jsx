import { createBrowserRouter } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Settings from "../pages/Settings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
]);

export default router;
