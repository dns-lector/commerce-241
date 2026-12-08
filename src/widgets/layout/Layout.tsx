import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";

export default function Layout() {
    const {isBusy, user} = useContext(AppContext);

    return <>
    <header>
        <div className="logo">
            Commerce-241
        </div>
        <div className="search">
            <input type="text" placeholder="Search..." />
        </div>
        <nav>
            <Link className="nav-link" to="/" title="Домашня сторінка">
                <span className="material-symbols-outlined">home</span>
            </Link>
            <Link className="nav-link" to="/about" title="Про нас">
                <span className="material-symbols-outlined">chat_info</span>
            </Link>
            <Link className="nav-link" to="/contact" title="Наші контакти">
                <span className="material-symbols-outlined">person_pin_circle</span>
            </Link>
            {user
            ?<Link className="nav-link" to="/profile" title="Мій профіль">
                <img src={user.imageUrl} alt='User' className="nav-user-avatar" />
            </Link>
            :<Link className="nav-link" to="/auth" title="Вхід до сайту">
                <span className="material-symbols-outlined">account_circle</span>
            </Link>}
            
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