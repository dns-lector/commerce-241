import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";

export default function Layout() {
    const {isBusy} = useContext(AppContext);

    return <>
    <header>
        <div className="logo">
            Commerce-241
        </div>
        <div className="search">
            <input type="text" placeholder="Search..." />
        </div>
        <nav>
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/about">About</Link>
            <Link className="nav-link" to="/contact">Contact</Link>
            <Link className="nav-link" to="/auth">Auth</Link>
        </nav>
    </header>

    <main>
        <Outlet />
    </main>

    <footer>
        Розробка комерційних додатків, 
        &copy; ITSTEP, KN-P-241, 2026
    </footer>

    {isBusy && <div className="busy-wrapper">
      <div className="busy-content">Loading...</div>
    </div>}
    </>;
}