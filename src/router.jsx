import { Children } from "react";
import App from "./App";
import Home from "./userPages/Home";
import Login from "./userPages/Login";
import Dashboard from "./adminPages/Dashboard";
import { createBrowserRouter } from "react-router-dom";
import Register from "./userPages/Register";

const router = createBrowserRouter([

    {
        path:'/',
        element:<App />,
        children:[
            {
                path:'/',
                element:<Home />
            },
            {
                path:'/login',
                element:<Login />
            },
            {
                path:'/admin',
                element:<Dashboard />
            },
            {
                path:'/register',
                element:<Register />
            }
        ]
    }

])
export default router;