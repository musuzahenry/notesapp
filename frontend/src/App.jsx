import React from "react"
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import NotFound from "./pages/NotFound"
import ProtectedRoute from "./components/ProtectedRoute"
import MainMenu from "./components/MainMenu"
import "./styles/App.css"




function LogOut(){
   localStorage.clear()
   return <Navigate to = "/login" />
}


function RegisterAndClear(){
  localStorage.clear()
  return <Navigate to = "/login" />
}


function App() {
  return (
    <>
   <BrowserRouter>
          <Routes>
            
            <Route 
              path= "/"
              element ={
                <ProtectedRoute>
                  <div className="wrapper">
                    <div className="main-menu">
                        <MainMenu />
                    </div>
                    <div className="main-content">
                      <Home />
                    </div>
                  </div>
                </ProtectedRoute>  
                
              }
            />

            <Route path ="/login" element = {<Login />} />
            <Route path ="/logout" element = {<LogOut />} />
            <Route path="/register" element = {<Register />}  />
            <Route path= "*" element = {<NotFound />} />
                  
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
