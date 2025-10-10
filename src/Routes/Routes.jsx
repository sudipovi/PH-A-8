import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "../Root/Root";
import ErrorPage from "../Pages/ErrorPage";
import Home from "../Pages/Home";
import AppPage from "../Pages/AppPage";
import InstallPage from "../Pages/InstallPage";
import AppDetails from "../Pages/AppDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: ()=> fetch('/App.json'),
        path: "/",
        Component: Home,
      },
      {
        path:"/app",
        Component: AppPage,
      },
      {
        path:"/installedApps",
        loader: ()=> fetch('/App.json'),
        Component: InstallPage,
      },
      {
        path:"/appDetails/:id",
        loader: ()=> fetch('/App.json'),
        Component: AppDetails,
      }
    ],
  },
]);
