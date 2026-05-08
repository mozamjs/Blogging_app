import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'

import Layout from "../components/Layout"


import Home from "../pages/Home"
import Login from "../pages/Login"
import Signup from "../pages/Signup"
import Dashboard from "../pages/Dashboard"
import Profile from "../pages/Profile"
import AuthorBlogs from "../pages/AuthorBlogs"

const AppRoutes = () => {
  return (
    <BrowserRouter>
        <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="author/:id" element={<AuthorBlogs />} />
        </Route>

        </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
