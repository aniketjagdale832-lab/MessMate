
import { createRoot } from 'react-dom/client'
import {RouterProvider} from 'react-router-dom'
import router from './router.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css';


createRoot(document.getElementById('root')).render(
  <RouterProvider router = {router} />
)
