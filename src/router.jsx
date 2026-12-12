import { Children } from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/userPages/Home";
import Register from "./pages/userPages/Register";
import Dashboard from "./pages/adminpages/Dashboard";
import Login from "./pages/userPages/Login";
import AdminProtected from "./AdminProtected";
import ManageStudent from "./pages/adminPages/ManageStudent";
import ManageFood from "./pages/adminPages/ManageFood";
import App from "./App";
import Profile from "./pages/userPages/Profile";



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
                path:'/register',
                element:<Register />
            },
            {
                path:'/login',
                element:<Login />

            },
            {
                path:'/profile',
                element:<Profile />

            },
            {
               element:<AdminProtected />,
               children :[
            
                    {
                        path:'/admin',
                        element:<Dashboard />
                    }
                    ,
                    {
                        path:'students',
                        element:<ManageStudent />
                    },
                    {
                        path:'food',
                        element:<ManageFood />
                    }
                ]
            
            }
        ]
    }

        
        
    

])
export default router;