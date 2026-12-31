import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import GuildExplorerPage from "./pages/guilds/GuildExplorerPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar />

        <main className="mx-auto max-w-6xl px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/guilds" replace />} />
            <Route path="/guilds" element={<GuildExplorerPage />} />
            <Route path="/guilds/new" element={<h1>Create Guild Page</h1>} />
            <Route path="/guilds/:slug" element={<h1>Guild Detail Page</h1>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}