import SignUp from "./auth/SignUp"
import Login from "./auth/Login"
import ForgotPassword from "./auth/ForgotPassword"
import ResetPassword from "./auth/ResetPassword"
import VerifyEmail from "./auth/VerifyEmail"
import HeroSection from "./components/HeroSection"
import { createBrowserRouter } from "react-router-dom"
import { RouterProvider } from "react-router-dom"
import MainLayout from "./layout/MainLayout"
import Profile from "./components/Profile"
import SearchPage from "./components/SearchPage"
import Cart from "./components/Cart"
import Success from "./components/Success"
import Restaurant from "./admin/Restaurant"
import AddMenu from "./admin/AddMenu"
import Orders from "./admin/Orders"

const appRouter = createBrowserRouter([


  {
    path:"/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HeroSection />,
      },
      {
        path:"/profile",
        element:<Profile/>
      },
      {
        path:"/search/:text",
        element:<SearchPage/>
      },
      {
        path:"/cart",
        element:<Cart/>
      },
      {
        path:"/order/status",
        element:<Success/>
      },
      //admin service starts here
      {
        path:"/admin/restaurant",
        element:<Restaurant/>,
      },
      {
        path:"/admin/menu",
        element:<AddMenu/>,
      },
      {
        path:"/admin/orders",
        element:<Orders/>,
      },
    ],
  },
  {
    path:"/signup",
    element:<SignUp />,
  },
  {
    path:"/login",
    element:<Login/>,
  },
  {
    path:"/forgot-password",
    element:<ForgotPassword/>,
  },
  {
    path:"/reset-password",
    element:<ResetPassword/>,
  },
  {
    path:"/verify-email",
    element:<VerifyEmail/>,
  },
])

const App = () => {
  return (
    <main >
    <RouterProvider router={appRouter}></RouterProvider>
    </main>
  )
}

export default App