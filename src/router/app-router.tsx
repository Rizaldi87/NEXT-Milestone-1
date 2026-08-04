import { createBrowserRouter } from "react-router-dom";
import { catalogLoader } from "../api/catalog-api";
import App from "../App";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    loader: catalogLoader,
  },
]);
