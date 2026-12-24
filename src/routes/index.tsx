import { createBrowserRouter } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import ErrorDetail from "./ErrorDetail";
import AuthorizedUsers from "./AuthorizedUsers";
import MenuAdmin from "./MenuAdmin";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorDetail />
  },
  {
    path: "/login",
    element: <Login />,
    children: [
      {
        index: true,
        element: <AuthorizedUsers />
      },
      {
        path: "admin",
        element: <MenuAdmin />
      }
    ]
  }
]);

export default router;