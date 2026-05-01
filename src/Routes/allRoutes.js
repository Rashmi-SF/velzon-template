import React from "react";
import { Navigate } from "react-router-dom";

import DashboardEcommerce from "../pages/Dashboard";

const authProtectedRoutes = [
  
  { path: "/dashboard", component: <DashboardEcommerce /> },

  // this route should be at the end of all other routes
  // eslint-disable-next-line react/display-name
  {
    path: "/",
    exact: true,
    component: <Navigate to="/dashboard" />,
  },
  { path: "*", component: <Navigate to="/dashboard" /> },
];

const publicRoutes = [
];

export { authProtectedRoutes, publicRoutes };