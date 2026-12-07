
import { createRoot } from 'react-dom/client'
import {RouterProvider} from 'react-router-dom'
import router from './router.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css';
import AuthContextProvider from './contextApi/AuthContextProvider.jsx';


createRoot(document.getElementById('root')).render(
  <AuthContextProvider>
  <RouterProvider router = {router} />
  </AuthContextProvider>
)
