// src/Profile.jsx
import { useContext } from "react";
import { UserContext } from "./App";

function Profile() {
    const { name, age } = useContext(UserContext);

    return (
        <div>
            <h1>Welcome, {name}</h1>
            <p>Age: {age}</p>
        </div>
    );
}

export default Profile;