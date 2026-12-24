import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext, useEffect, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";
import themeLight from "../../app/ui/ThemeLight";
import themeDark from "../../app/ui/ThemeDark";

export default function Layout(
    {toastQueue, setToastQueue}:
    {toastQueue:IToast[], setToastQueue:React.Dispatch<React.SetStateAction<IToast[]>>}
) {
    const {isBusy, user, activeCart, theme, setTheme} = useContext(AppContext);
    const [shownToast, setShownToast] = useState<IToast|undefined>();

    useEffect(() => {
        // console.log(toastQueue, shownToast);
        if(toastQueue.length > 0) {
            if(!shownToast) {
                let toast = toastQueue[0];
                setShownToast(toast);
                setTimeout(
                    () => {
                        setToastQueue((prev) => prev.filter(t => t.id != toast.id));
                        setShownToast(undefined);
                    }, 
                    (toast.interval ?? 3) * 1000
                );
            }
        }
    }, [toastQueue]);

    const themeSeclectorClick = () => {
        setTheme(theme.colorScheme.surface == themeLight.colorScheme.surface
            ? themeDark : themeLight
        )
    }

    return <>
    <header style={{
        color:theme.colorScheme.onTertiary, 
        backgroundColor:theme.colorScheme.tertiary,
        ...theme.typography.bodyMedium}}>
        <span>
            <Link to="/" className="nav-logo">
                Commerce-241
            </Link>
            <span onClick={themeSeclectorClick}
                style={{backgroundColor: theme.colorScheme.surface}} 
                className="theme-selector"></span>
        </span>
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
            <Link 
                to="/cart" className="nav-cart-link"
                title={activeCart.items.length == 0 
                    ? "Ваш кошик поки що порожній" 
                    : "У кошику " + activeCart.items.length + 
                        " позицій на " + activeCart.price + " грн"}
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M5.59,21.41Q5,20.83 5,20t0.59-1.41T7,18q0.83 0 1.41,0.59Q9,19.18 9,20T8.41,21.41Q7.83,22 7,22T5.59,21.41Zm10,0Q15,20.83 15,20t0.59-1.41T17,18t1.41,0.59Q19,19.18 19,20t-0.59,1.41T17,22t-1.41-0.59ZM1,4V2H4.28l4.25,9h7l3.9-7H21.7l-4.4,7.95q-0.27,0.5-0.74,0.78T15.55,13H8.1L7,15H19v2H7q-1.13,0-1.71-0.98T5.25,14.05L6.6,11.6L3,4H1Z"/></svg>
                <span>{activeCart.items.length}</span>
            </Link>
        </nav>
    </header>

    <main style={{
        backgroundColor:theme.colorScheme.surface,
        color:theme.colorScheme.onSurface,
        ...theme.typography.bodyMedium}}>
        <Outlet />
    </main>

    <footer>
        Розробка комерційних додатків, 
        &copy; ITSTEP, KN-P-241, 2026
        --{toastQueue.length}-- 
    </footer>

    {isBusy && <div className="busy-wrapper">
      <div className="busy-content">Loading...</div>
    </div>}

    {shownToast && <div className="toaster-container">
        <div className={"toast-view toast-view-" + (shownToast.isUrgent ? "urgent" : "normal")}>{shownToast.message}</div>
    </div>}
    </>;
}
/*
Д.З. Реалізувати принаймні один з пунтів (на вибір)
Toast: розвиток
- реалізувати реакцію на клік (тап) по повідомленню
 = закривати повідомлення
 = виконувати дію, закладену в саме повідомлення (розширити IToast)
- розширити дизайн
 = додати заголовок: звідки походить повідомлення
 = додати іконку, можливо, з перед-вибором (інформація, зауваження, помилка) 
- покращити дизайн
 = анімація появи/зникнення (fade-in/out, transition)
 = зміна кольору (випадкова) при зміні повідомлень одного пріоритету

*/