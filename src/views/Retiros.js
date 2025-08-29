import { useState } from "react";
import Navbar from "../components/Navbar";
import { FaUserEdit } from "react-icons/fa";
import { BsTrash3 } from "react-icons/bs";

function Retiros() {

  const [usuarios, setUsuarios] = useState([
    { id: 1, nombre: "David Rivera", usuario: "Daerimuz", banco: "Santander-123456789", monto: 10000, fecha: "01/02/2001" },
    { id: 2, nombre: "María López", usuario: "MarLopez", banco: "BBVA-987654321", monto: 25000, fecha: "15/03/2005" },
    { id: 3, nombre: "Carlos Pérez", usuario: "Carlitos", banco: "Banorte-456123789", monto: 5000, fecha: "20/07/2010" },
    { id: 4, nombre: "Diana Morales", usuario: "Dikamora", banco: "HSBC-4568435874", monto: 50000, fecha: "12/03/2010" },
    { id: 5, nombre: "Marlon Trejo", usuario: "Marliton", banco: "NU-123123123", monto: 15000, fecha: "22/04/2018" },
    { id: 6, nombre: "monica Ramos", usuario: "Worever", banco: "BanCoppel-456464578", monto: 35000, fecha: "10/12/2013" },
  ]);
  const [formData, setFormData] = useState({
    id: "", nombre: "",usuario: "",banco: "", monto: "", fecha: ""
  });

  const [isEditing, setIsEditing] = useState(false);


 const campoEditado = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));
};

// Crear nuevo
const nuevoRetiro = () => {
  // Creamos un nuevo objeto con los datos del formulario
  const nuevo = {
    ...formData,
    id: usuarios.length + 1, 
  };
  // Agregamos al array
  setUsuarios([...usuarios, nuevo]);
  setFormData({ id: "", nombre: "", usuario: "", banco: "", monto: "", fecha: "" });
};

// Editar existente
const handleUpdate = () => {
  if (!formData.id) {
    alert("Selecciona un usuario para editar");
    return;
  }
  setUsuarios(
    usuarios.map((u) =>
      u.id === formData.id ? formData : u
    )
  );

  setFormData({ id: "", nombre: "", usuario: "", banco: "", monto: "", fecha: "" });
};

  const openEditModal = (usuario) => {
  setIsEditing(true);
  setFormData(usuario);
  const modal = new window.bootstrap.Modal(document.getElementById("modalUsuario"));
  modal.show();
};

    const openNewModal = () => {
      setIsEditing(false);
      setFormData({
        id: usuarios.length + 1, nombre: "", usuario: "",banco: "", monto: "", fecha: "" });
      const modal = new window.bootstrap.Modal(document.getElementById("modalUsuario"));
      modal.show();
    };

  const handleDelete = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este usuario?")) {
      setUsuarios(usuarios.filter((u) => u.id !== id));
    }
  };

  
  return (
    <div>
      <Navbar/>
      <h1 className="mt-5 mb-5">Retiros</h1>
      <button className="btn btn-primary" onClick={openNewModal}>
        Nuevo Retiro
      </button>
      <div className='table-responsive m-0 m-sm-5'>
        <table className="table table-success table-striped">
      <thead>
        <tr>
          <th scope="col">Id</th>
          <th scope="col">Nombre</th>
          <th scope="col">Usuario</th>
          <th scope="col">Banco</th>
          <th scope="col">Monto</th>
          <th scope="col">Fecha</th>
          <th scope="col">Editar</th>
          <th scope="col">Eliminar</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map((u) => (
          <tr key={u.id}>
            <th scope="row">{u.id}</th>
            <td>{u.nombre}</td>
            <td>{u.usuario}</td>
            <td>{u.banco}</td>
            <td>${u.monto.toLocaleString()}</td>
            <td>{u.fecha}</td>
            <td>
              <button
                className="btn btn-success btn-sm me-2"
              onClick={() => openEditModal(u)}
              >
                <FaUserEdit />
              </button>
            </td>
            <td>
              <button
                className="btn btn-danger btn-sm me-2"
                onClick={() => handleDelete(u.id)}
              >
                <BsTrash3 />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
      </div>

      {/* MODAL */}
      <div className="modal fade" id="modalUsuario" tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title fs-5">
                    {isEditing ? "Editar Retiro" : "Nuevo Retiro"}
                  </h1>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>

                <div className="modal-body">
                  <div className="form-group">
                    <label htmlFor="id">ID</label>
                    <input
                      className="form-control"
                      type="text"
                      name="id"
                      id="id"
                      readOnly={isEditing} 
                      value={formData.id}
                      onChange={campoEditado}
                    />
                    <br/>

                    <label htmlFor="nombre">Nombre</label>
                    <input
                      className="form-control"
                      type="text"
                      name="nombre"
                      id="nombre"
                      value={formData.nombre}
                      onChange={campoEditado}
                    />
                    <br/>

                    <label htmlFor="usuario">Usuario</label>
                    <input
                      className="form-control"
                      type="text"
                      name="usuario"
                      id="usuario"
                      value={formData.usuario}
                      onChange={campoEditado}
                    />
                    <br/>

                    <label htmlFor="banco">Banco</label>
                    <input
                      className="form-control"
                      type="text"
                      name="banco"
                      id="banco"
                      value={formData.banco}
                      onChange={campoEditado}
                    />
                    <br/>

                      <label htmlFor="monto">Monto</label>
                    <input
                      className="form-control"
                      type="text"
                      name="monto"
                      id="monto"
                      value={formData.monto}
                      onChange={campoEditado}
                    />
                    <br/>

                    <label htmlFor="fecha">Fecha</label>
                    <input
                      className="form-control"
                      type="text"
                      name="fecha"
                      id="fecha"
                      value={formData.fecha}
                      onChange={campoEditado}
                    />
                    <br/>

                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Cancelar</button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    data-bs-dismiss="modal" 
                    onClick={isEditing ? handleUpdate : nuevoRetiro}
                  >
                    {isEditing ? "Guardar Cambios" : "Crear Retiro"}
                  </button>
                </div>
              </div>
            </div>
          </div>
    </div>
  );
}

export default Retiros;
