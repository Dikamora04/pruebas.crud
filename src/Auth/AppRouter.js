import React from 'react';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Login from '../Login';
import Inicio from '../views/Inicio';
import Retiros from '../views/Retiros';
import Inversiones from '../views/Inversiones';
import Usuarios from '../views/Usuarios';
// import {useLocalStorage} from 'react-use';
// import { useEffect, useState } from "react";
// import { Navigate, Outlet } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom'; 


function AppRouter() {
  //     const [loggedIn, setLoggedIn] = useState(true);
//     const [user, setUser] = useLocalStorage('user');

//     const checkForInactivity = () => {
//         const expireTime = localStorage.getItem("expireTime");
//         if (expireTime && parseInt(expireTime, 10) < Date.now()) {
//             console.log("Log out!");
//             setLoggedIn(false);
//             setUser(""); 
//             localStorage.removeItem('user'); 
//             localStorage.removeItem('loggedIn'); 
//             window.location.reload();
//         }
//     };

//     const updateExpireTime = () => {
//         const expireTime = Date.now() + 15 * 60 * 1000;
//         localStorage.setItem("expireTime", expireTime);
//     };

//     useEffect(() => {
//         const interval = setInterval(() => {
//             checkForInactivity();
//         }, 1000);
//         return () => clearInterval(interval);
//     }, []);

//     useEffect(() => {
//         updateExpireTime();

//         const events = ['click', 'keypress', 'scroll', 'mousemove'];
//         events.forEach(event => window.addEventListener(event, updateExpireTime));

//         return () => {
//             events.forEach(event => window.removeEventListener(event, updateExpireTime));
//         };
//     }, []);
    
//     const isAuthenticated = !!user;
  return (
    <Router>
      {/* <Route element={<Rutaprotegida canActivate={isAuthenticated} />}></Route> */}
        <Routes>
            <Route exact path={'/'} element={<Login/>} />
            <Route exact path={'/inicio'} element={<Inicio/>} />
            <Route exact path={'/retiros'} element={<Retiros/>}/>
            <Route exact path={'/inversion'} element={<Inversiones/>}/>
            <Route exact path={'/usuarios'} element={<Usuarios/>}/>
        </Routes>
    </Router>
  )
}

export default AppRouter