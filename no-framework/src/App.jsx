import { Suspense } from "react";
import ServerComponent from "./ServerComponent";
import ClientComponent from "./ClientComponent";

export default function App() {
    console.log("App component  server rendered");
    return(
        <Suspense fallback={<div>Loading...</div>}>
            <h1>Notes App</h1>
            <ServerComponent />
            <ClientComponent />
        </Suspense>
    )
}