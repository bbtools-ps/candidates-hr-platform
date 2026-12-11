import { MotionConfig } from "motion/react";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Fallback from "./components/Fallback";
import HomePage from "./routes";
import ErrorPage from "./routes/ErrorPage";
import RootLayout from "./routes/RootLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <Fallback />,
    children: [
      {
        path: "",
        element: <HomePage />,
        children: [
          {
            path: "new-candidate",
            lazy: () => import("./routes/new-candidate"),
          },
          {
            path: "edit-candidate",
            lazy: () => import("./routes/edit-candidate"),
          },
        ],
      },
    ],
  },
]);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
