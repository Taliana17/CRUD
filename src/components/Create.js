import React, {useState} from "react";
import { db } from "../firebaseConfig/firebase";
import { useNavigate} from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";

const Create = () => {
    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");
    const [gamertag, setGamertag] = useState("");
    const [roles, setRoles] = useState("");
    const [provider, setProvider] = useState("");
    const navigate = useNavigate();
    const usersCollection = collection(db, "users");
    const handleSubmit = async (e) => {
        e.preventDefault();
        await addDoc(usersCollection, {
            displayName: displayName,
            email: email,
            gamertag: gamertag,
            roles: roles,
            provider: provider
        });
        navigate("/");
    };

    return (
        <div>
            <h2>Crear Usuario</h2>
            {/* Formulario para crear usuario */}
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
                <button type="submit">Crear</button>
            </form>
        </div>
    );
};

export default Create;


