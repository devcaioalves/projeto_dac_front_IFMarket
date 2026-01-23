import AppRoutes from "../routes/AppRoutes";
import { ToastContainer } from "react-toastify";

export default function App() {
    return (
        <>
            <AppRoutes />

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                pauseOnHover
                draggable
            />
        </>
    );
}
