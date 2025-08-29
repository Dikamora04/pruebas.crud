// import React, { useState, useEffect } from 'react';
import React from 'react';
// import './App.css';
// import Swal from 'sweetalert2';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';


function Login() {
  // const [isChecked, setIsChecked] = useState(false);

  // const navigate = useNavigate();
  
  // const [user, setUser] = useState(localStorage.getItem("userNameInput"));
  // const [pass, setPass] = useState("");
  // const [error, setError] = useState(false);

  // const [isLoading, setIsLoading] = useState(false); 
  // const [isButtonDisabled, setIsButtonDisabled] = useState(false); 

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //     if (user === "" || pass === "") {
  //       setError(true)
  //       return
  //     }
  //     setError(false);

  //     setIsLoading(true);
  //     setIsButtonDisabled(true);
  
  //   const data = {
  //       "user": user,
  //       "pass": pass,
  //   };

  //     axios.post(`${API1}login`, data, {
  //     headers: {
  //       'Authorization': `Basic ${encodedCredentials50}`,
  //       'Content-Type': 'application/json'
  //     }
  //   })
  //   .then((response) => {
      
  //     if (response.data.message === "Successful login.") {
  //       if (isChecked  === true){
          
  //         localStorage.setItem('userNameInput', user);
  //       }
  //       localStorage.removeItem('user');
  //       setIsLoading(false);
  //       setIsButtonDisabled(false);
  //       localStorage.setItem('user', JSON.stringify(user));
  //       Swal.fire({
  //         title: t("alerta.exito"),
  //         text: t("alerta.exitoAlerta"),
  //         icon: 'success',
  //         confirmButtonText: 'OK'
  //       }).then((result) => {
  //         if (result.isConfirmed) {
  //           navigate("/index");
  //           window.location.reload();
  //         }
  //       });
  //     }
      
  //   })
  //   .catch((error) => {
  //     if (error.response.data.error === "Invalid username or password."  ) {

  //       Swal.fire({
  //       title: 'Error',
  //       text: t("alerta.errorLoginUsuario"),
  //       icon: 'error',
  //       confirmButtonText: 'OK'
  //       });
  //     }

  //     if (error.response.data.error === "Internal error. Contact support.") {
  //       console.error('Error:', error.response.data.error);
  //       Swal.fire({
  //         title: 'Error',
  //         text: t("alerta.errorAlerta"),
  //         icon: 'error',
  //         confirmButtonText: 'OK'
  //       });
  //     }
  //     setIsLoading(false);
  //     setIsButtonDisabled(false);
  //   });
    
  // } 
  // const handleCheckboxChange = (event) => {
  //   setIsChecked(event.target.checked);
    
  // };

  return (
  
  <div className="container">
      {/* Outer Row */}
      <div className="row justify-content-center">
        
        <div className="col-xl-10 col-lg-12 col-md-9">
          <div className="card o-hidden border-0 shadow-lg my-5">
            
            <div className="card-body p-0">
              {/* Nested Row within Card Body */}
              <div className="row">
                <div className="col-lg-6 d-none d-lg-block">
                <img className="img-fluid px-3 px-sm-4 mt-3 mb-4" style={{width: '40rem', height: '26rem'}} src="img/login.jpg" alt="forgot"></img>
              </div>
                <div className="col-lg-6">
                  <div className="p-5">
                    <div className="text-center">
                      <h1 className=" text-gray-900 mb-4">Bienvenido</h1>
                    </div>
                    <form className="user" >
                      <div className="form-group">
                        <input type="text"
                        className="form-control form-control-user mb-4"
                          id="exampleInputEmail"  
                          placeholder="Usuario"
                        //   value={user} onChange={(e) => setUser(e.target.value)}
                          />
                      </div>
                      <div className="form-group">
                        <input type="password"
                        className="form-control form-control-user mb-4"
                        id="exampleInputPassword"
                        placeholder="Contraseña" 
                        //  value={pass} onChange={(e) => setPass(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <div className="custom-control custom-checkbox small">
                          <input type="checkbox" className="custom-control-input" id="customCheck"
                        //   checked={isChecked}
                        //   onChange={handleCheckboxChange}
                          />
                          <label className="custom-control-label mb-4" htmlFor="customCheck">Recuérdame </label>
                        </div>
                      </div>
                      {/* <button type="submit" className="btn btn-primary btn-user btn-block"disabled={isButtonDisabled} onClick={handleSubmit} 
                        >
                          {isLoading ? 'Loading...' : t("login.loginL")} 
                      </button> */}
                      <button type="submit" className="btn btn-primary btn-user btn-block"
                        >
                            Iniciar Sesión 
                      </button>
                      <hr />
                      <div className="text-center">
                        <a className="small" href="#!">Ir a pagina princiapl</a>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default Login;