import { useApi } from "../components/ApiApi";
import Navbar from "../components/Navbar";
import { FaUserEdit } from "react-icons/fa";
import { BsTrash3 } from "react-icons/bs";

function Inversiones() {
  const { datos, error, loading } = useApi(Array.from({ length: 18 }, (_, i) => i + 1));

  if (loading) return <p>Cargando ...</p>;
  
  return (
    <div>
      <Navbar/>
      <h1 className="mt-5 mb-5">Inversiones</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className='table-responsive m-0 m-sm-5'>
        <table className="table table-striped table-bordered align-middle text-nowrap">
          <thead>
            <tr>
              <th scope="col">Id</th>
              <th scope="col">Nombre</th>
              <th scope="col" className='columna-email'>Email</th>
              <th scope='col'>Documento</th>
              <th scope="col">Editar</th>
              <th scope="col">Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {datos.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td className='columna-email'>{item.location_area_encounters}</td>
                <td><img alt='pokemon' src={item.sprites.front_default} className="w-25 rounded"/></td>
                <td>
                  <a className="btn btn-primary btn-sm" href="#!">
                    <FaUserEdit />
                  </a>
                </td>
                <td>
                  <form method="POST" action="">
                    <input type="hidden" name="id" value=""/>
                    <button className="btn btn-danger btn-sm" type="submit">
                      <BsTrash3 />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Inversiones;
