import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebaseConfig/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

const Edit = () => {
    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");
    const [gamertag, setGamertag] = useState("");
    const [roles, setRoles] = useState("");
    const [provider, setProvider] = useState("");

    const navigate = useNavigate();
    const { id } = useParams();

    // Obtener usuario por ID
    const getUserById = async (id) => {
        const user = await getDoc(doc(db, "users", id));
        if (user.exists()) {
            setDisplayName(user.data().displayName);
            setEmail(user.data().email);
            setGamertag(user.data().gamertag);
            setRoles(user.data().roles);
            setProvider(user.data().provider);
        } else {
            console.log("El usuario no existe");
        }
    };

    useEffect(() => {
        getUserById(id);
    }, []);

    // Guardar cambios
    const handleSubmit = async (e) => {
        e.preventDefault();
        const userDoc = doc(db, "users", id);
        await updateDoc(userDoc, {
            displayName,
            email,
            gamertag,
            roles,
            provider
        });
        navigate("/"); // redirige al home
    };

    return (
        <div>
            <h2>Editar Usuario</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Gamertag"
                    value={gamertag}
                    onChange={(e) => setGamertag(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Roles"
                    value={roles}
                    onChange={(e) => setRoles(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Proveedor"
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                />
                <button type="submit">Editar</button>
            </form>
        </div>
    );
};

export default Edit;
