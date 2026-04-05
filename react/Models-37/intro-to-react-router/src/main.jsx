import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Component/Root/Root.jsx';
import Mobiles from './Component/Mobiles/Mobiles.jsx';
import Laptops from './Component/Laptops/Laptops.jsx';
import Home from './Component/Home/Home.jsx';
import Users from './Component/Users/Users.jsx';
import Users2 from './Component/Users2/Users2.jsx';

const usersPromise = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {index: true , Component:Home},
      {path : 'mobiles', Component:Mobiles},
      {path : 'laptops', Component:Laptops},
      {path:'header', Component:Headers},
      {
        path: 'users',
        loader:() => fetch('https://jsonplaceholder.typicode.com/users'), 
        Component: Users
      },
      {
        path:'users2',
        element: <Suspense fallback={<span>Loading ....</span>}>
          <Users2 usersPromise={usersPromise}></Users2>
        </Suspense>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
