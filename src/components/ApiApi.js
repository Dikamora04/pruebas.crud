// hooks/useApi.js
import { useState, useEffect } from "react";

export const useApi = (ids = []) => {
  const [datos, setDatos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const BASE_URL = 'https://jsonplaceholder.typicode.com/users/';

  // GET por IDs
  const fetchAll = async () => {
    if (ids.length === 0) return;
    setLoading(true);
    try {
      const resultados = await Promise.all(
        ids.map(id =>
          fetch(`${BASE_URL}${id}`).then(res => {
            if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
            return res.json();
          })
        )
      );
      setDatos(resultados);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // POST
  const createUser = async (newUser) => {
    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });
      return await res.json();
    } catch (err) {
      setError(err.message);
    }
  };

  // PUT
  const updateUser = async (id, updatedUser) => {
    try {
      const res = await fetch(`${BASE_URL}${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser)
      });
      return await res.json();
    } catch (err) {
      setError(err.message);
    }
  };

  // DELETE
  const deleteUser = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}${id}`, {
        method: "DELETE"
      });
      return res.status === 200; 
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return { datos, error, loading, createUser, updateUser, deleteUser, setDatos };
};
