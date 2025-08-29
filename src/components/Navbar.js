import React, {useState} from 'react';

const Navbar = () => {

    const [sidebarToggled, setSidebarToggled] = useState(false);
    const handleSidebarToggle = () => {
        setSidebarToggled(!sidebarToggled);
      };


      //Boton para cerrar sesion, onCLick 
    //   const handleLogout = () => {
    //     localStorage.clear();
    //     sessionStorage.clear();
    //   }

  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand" href="/inicio">Administrador</a>
                <button 
                className="navbar-toggler" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#navbarSupportedContent" 
                aria-controls="navbarSupportedContent" 
                aria-expanded="false" 
                aria-label="Toggle navigation" 
                onClick={handleSidebarToggle}>
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${sidebarToggled ? "show" : ""}`} id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                    <a className="nav-link" aria-current="page" href="/usuarios">Usuarios</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link" href="/retiros">Retiros</a>
                    </li>
                    {/* <li className="nav-item">
                    <a className="nav-link" href="/retirosPro">Retiros Programados</a>
                    </li> */}
                    <li className="nav-item">
                    <a className="nav-link" href="/inversion">Inversiones</a>
                    </li>

                </ul>
                    <a className="btn btn-outline-primary" type="submit" href="/">Cerrar Sesión</a>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default Navbar