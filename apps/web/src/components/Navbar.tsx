import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
    ? "text-white font-medium"
    : "text-slate-400 hover:text-white transition-colors";

export default function Navbar() {
    return (
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold tracking-tight text-indigo-400">
            Ritsu
        </Link>

        <div className="flex items-center gap-6 text-sm">
            <NavLink to="/guilds" className={navLinkClass}>
            Explore Guilds
            </NavLink>
            <NavLink
            to="/guilds/new"
            className="rounded-lg bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-500 transition-colors"
            >
            + Create Guild
            </NavLink>
        </div>
        </nav>
    </header>
    );
}