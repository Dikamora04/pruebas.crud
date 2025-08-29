import { useApi } from "../components/ApiApi";
import { useState } from "react";
import Navbar from "../components/Navbar";
import { FaUserEdit } from "react-icons/fa";
import { BsTrash3 } from "react-icons/bs";

function Usuarios() {

const { datos, error, loading, createUser, updateUser, deleteUser, setDatos } = useApi(Array.from({ length: 10 }, (_, i) => i + 1));

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    phone: ""
  });

  const [isEditing, setIsEditing] = useState(false);

 const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));
};

  const handleCreate = async () => {
    const nuevo = await createUser(formData);
    setDatos([...datos, nuevo]);
    setFormData({ id: "", name: "", email: "", phone: "" });
  };

 const handleUpdate = async () => {
    if (!formData.id) return alert("Selecciona un usuario para editar");
    const actualizado = await updateUser(formData.id, formData);
    setDatos(datos.map((item) => (item.id === formData.id ? actualizado : item)));
    setFormData({ id: "", name: "", email: "", phone: "" });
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
    id: datos.length + 1,  // autoincremento simple
    name: "",
    email: "",
    phone: ""
  });
  const modal = new window.bootstrap.Modal(document.getElementById("modalUsuario"));
  modal.show();
};

const handleDelete = async (id) => {
  if (window.confirm("¿Seguro que deseas eliminar este usuario?")) {
    try {
      await deleteUser(id); 
      console.log("Eliminado:", id);
      setDatos((prevDatos) => prevDatos.filter((user) => user.id !== id));
      
    } catch (error) {
      console.error("Error eliminando usuario:", error);
    }
  }
};



  if (loading) return <p>Cargando ...</p>;


  return (
    <div>
      <Navbar/>
      <h1 className="mt-5 mb-5">Usuarios</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {/* El 'data-bs-target', su valor debe ser igual al id del modal  */}
      <button className="btn btn-primary" onClick={openNewModal}>
        Nuevo Usuario
      </button>
        <div className='table-responsive m-0 m-sm-5'>
          <table className="table table-striped table-bordered align-middle text-nowrap">
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Nombre</th>
                <th scope="col" className='columna-email'>Email</th>
                <th scope='col'>Telefono</th>
                <th scope="col">Editar</th>
                <th scope="col">Eliminar</th>
              </tr>
            </thead>
            <tbody>
              {datos.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td className='columna-email'>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>
                    <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => openEditModal(item)}
                      >
                        <FaUserEdit/>
                      </button>
                  </td>
                  <td>
                    <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(item.id)}
                      >
                        <BsTrash3/>
                      </button>
                    {/* <form method="POST" action="">
                      <input type="hidden" name="id" value=""/>
                      <button className="btn btn-danger btn-sm" type="submit"> 
                        <BsTrash3 />
                      </button>
                    </form> */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

          <div className="modal fade" id="modalUsuario" tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title fs-5">
                    {isEditing ? "Editar Usuario" : "Nuevo Usuario"}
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
                      onChange={handleChange}
                    />
                    <br/>

                    <label htmlFor="name">Nombre</label>
                    <input
                      className="form-control"
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <br/>

                    <label htmlFor="email">Email</label>
                    <input
                      className="form-control"
                      type="text"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <br/>

                    <label htmlFor="phone">Teléfono</label>
                    <input
                      className="form-control"
                      type="text"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Cancelar</button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    data-bs-dismiss="modal" //Forma sencilla de cerrar el modal 
                    onClick={isEditing ? handleUpdate : handleCreate}
                  >
                    {isEditing ? "Guardar Cambios" : "Crear Usuario"}
                  </button>
                </div>
              </div>
            </div>
          </div>


    </div>
  );
}
export default Usuarios;