/* Global Imports */
import { RouterProvider } from "react-router/dom"
import { router } from "./Router"

/* CSS Imports */
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
  
/* Application Level Imports */
import * as UI from '@/components';
import * as Views from '@/pages';


function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
