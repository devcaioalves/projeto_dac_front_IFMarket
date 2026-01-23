import { Routes, Route } from "react-router-dom";

import PrivateRoute from "../components/common/PrivateRoute";

// Auth
import Login from "../pages/auth/Login";
import CreateAccount from "../pages/auth/CreateAccount";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ReceiveCode from "../pages/auth/ReceiveCode";
import AlterPassword from "../pages/auth/AlterPassword";

// App
import Home from "../pages/Home";
import CreateAnnounce from "../pages/announce/CreateAnnounce";
import ProposalsPage from "../pages/announce/ProposalsPage";
import UserSettings from "../pages/user/UserSettings";
import SearchResults from "../pages/SearchResults";

export default function AppRoutes() {
    return (
        <Routes>
            {/* Rotas públicas */}
            <Route path="/" element={<Login />} />
            <Route path="/criar-conta" element={<CreateAccount />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/receive-code" element={<ReceiveCode />} />
            <Route path="/alter-password" element={<AlterPassword />} />

            {/* Rotas privadas */}
            <Route element={<PrivateRoute />}>
                <Route path="/home" element={<Home />} />
                <Route path="/create-announce" element={<CreateAnnounce />} />
                <Route path="/user-settings" element={<UserSettings />} />
                <Route path="/proposals" element={<ProposalsPage />} />
                <Route path="/search" element={<SearchResults />} />
            </Route>
        </Routes>
    );
}
