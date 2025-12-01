import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import Home from "./pages/Home";
import ForgotPass from "./pages/ForgotPassword";
import ReceiveCode from "./pages/ReceiveCode";
import AlterPassword from "./pages/AlterPassword";
import CreateAnnounce from "./pages/CreateAnnounce";
import UserSettings from "./pages/UserSettings";
import ProposalsPage from "./pages/ProposalsPage";
import SearchResults from "./pages/SearchResults";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/criar-conta" element={<CreateAccount />} />
      <Route path="/home" element={<Home />} />
      <Route path="/forgot-password" element={<ForgotPass />} />
      <Route path="/receive-code" element={<ReceiveCode />} />
      <Route path="/alter-password" element={<AlterPassword />} />
      <Route path="/create-announce" element={<CreateAnnounce />} />
      <Route path="/user-settings" element={<UserSettings />} />
      <Route path="/proposals" element={<ProposalsPage />} />
      <Route path="/search" element={<SearchResults />} />
    </Routes>
  );
}
