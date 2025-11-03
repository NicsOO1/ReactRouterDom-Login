import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Reg from './components/Reg';
import Login from './components/Login';
import Home from './components/Home';

const App = () => {
  const router = createBrowserRouter([
    {path:"/", element:<Reg />},
    {path:"/register", element:<Reg />},
    {path:"/login", element:<Login />},
    {path:"/home", element:<Home />},
    { path: "*", element: <h1>404 Not Found</h1> }
  ]);
  return (
      <RouterProvider router={router} />
  )
}

export default App