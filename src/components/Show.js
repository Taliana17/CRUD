import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { db } from "../firebaseConfig/firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

export default function Show() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const usersCollection = collection(db, "users");

  // traer todos los usuarios
  const getUsers = async () => {
    const data = await getDocs(usersCollection);
    setUsers(data.docs.map((d) => ({ ...d.data(), id: d.id })));
  };

  // buscar en Firestore de forma exacta
  const searchUser = async (term) => {
    if (!term.trim()) {
      getUsers(); // si está vacío, mostrar todo
      return;
    }

    const qName = query(usersCollection, where("displayName", "==", term));
    const qEmail = query(usersCollection, where("email", "==", term));
    const qGamertag = query(usersCollection, where("gamertag", "==", term));

    const [snapName, snapEmail, snapGamertag] = await Promise.all([
      getDocs(qName),
      getDocs(qEmail),
      getDocs(qGamertag),
    ]);

    const results = [
      ...snapName.docs.map((d) => ({ ...d.data(), id: d.id })),
      ...snapEmail.docs.map((d) => ({ ...d.data(), id: d.id })),
      ...snapGamertag.docs.map((d) => ({ ...d.data(), id: d.id })),
    ];

    setUsers(results);
  };

  // eliminar usuario
  const deleteUsers = async (id) => {
    const userDoc = doc(db, "users", id);
    await deleteDoc(userDoc);
    getUsers();
  };

  // confirmación con SweetAlert
  const confirmDelete = (id) => {
    MySwal.fire({
      title: "¿Estás seguro?",
      text: "¡No podrás revertir esto!",
      icon: "warning",
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        deleteUsers(id);
        MySwal.fire("¡Eliminado!", "El usuario ha sido eliminado.");
      }
    });
  };

  // cargar todos al inicio
  useEffect(() => {
    getUsers();
  }, []);

  // ejecutar búsqueda cada vez que cambia searchTerm
  useEffect(() => {
    searchUser(searchTerm);
  }, [searchTerm]);

  return (
    <div className="container">
      <div className="row my-3">
        <div className="col d-flex justify-content-between align-items-center">
          <Link to="/create" className="btn btn-primary">
            Crear
          </Link>

          {/* Barra de búsqueda en vivo */}
          <input
            type="text"
            className="form-control w-50"
            placeholder="Buscar usuario (nombre, email o gamertag)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <table className="table table-dark table-hover">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Gamertag</th>
            <th>Rol</th>
            <th>Proveedor</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.displayName}</td>
                <td>{user.email}</td>
                <td>{user.gamertag}</td>
                <td>{user.roles}</td>
                <td>{user.provider}</td>
                <td>
                  <Link
                    to={`/edit/${user.id}`}
                    className="btn btn-info me-2"
                  >
                    <i className="fas fa-pencil" />
                  </Link>
                  <button
                    className="btn btn-danger"
                    onClick={() => confirmDelete(user.id)}
                  >
                    <i className="fas fa-trash" />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No se encontraron usuarios
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}