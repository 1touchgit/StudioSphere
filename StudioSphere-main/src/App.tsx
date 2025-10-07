import "./style.css";
import React, { useContext } from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import { LanguageContext, LanguageProvider } from "context/LanguageContext";
import { AppProvider } from "./context/AppContext";
import { AuthProvider } from "./context/AuthContext";

import HomeLayout from "layouts/HomeLayout";
import AuthLayout from "layouts/AuthLayout";
import AdminLayout from "layouts/AdminLayout";
import Contact from "views/home/Contact";
import About from "views/home/About";
import Browse from "views/home/Browse";
import ProductDetails from "views/home/ProductDetails";
import NewStudioSignUp from "views/home/NewStudioSignUp";

const NotFound = React.lazy(() => import("views/NotFound"));
const SignIn = React.lazy(() => import("views/auth/SignIn"));
const SignUp = React.lazy(() => import("views/auth/SignUp"));
const Landing = React.lazy(() => import("views/home/Landing"));
const Dashboard = React.lazy(() => import("views/admin/Dashboard"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        path: "",
        element: <Landing />,
      },
      {
        path: "browse",
        children: [
          {
            path: "",
            element: <Browse />,
          },
          {
            path: ":id",
            element: <ProductDetails />,
          },
        ]
      },
      {
        path: "new-studio",
        element: <NewStudioSignUp />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "",
        element: <Navigate to="/auth/sign-in" />,
      },
      {
        path: "sign-in",
        element: <SignIn />,
      },
      {
        path: "sign-up",
        element: <SignUp />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        path: "",
        element: <Dashboard />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default function App() {
  return (
    // <ThemeProvider>
    <LanguageProvider>
      <AppProvider>
        <AuthProvider>
          <App_root />
        </AuthProvider>
      </AppProvider>
    </LanguageProvider>
    // </ThemeProvider>
  );
}

const App_root = () => {
  const { language } = useContext(LanguageContext);
  return (
    <div
      id="app"
      data-theme="light"
      dir={`${language === "ar" ? "rtl" : "ltr"}`}
    >
      <RouterProvider router={router} />
    </div>
  );
};
