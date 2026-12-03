
import { useEffect } from "react";

function Basic() {

    useEffect(() => {

        async function getApp() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts/1"
                );

                const data = await response.json();

                console.log(data);
                return data;

            } catch (error) {
                console.error("Failed to load user data:", error);
            }
        }

        getApp();

    }, []);

    return (
        <>
            <h1>Hi</h1>
        </>
    );
}

export default Basic;
