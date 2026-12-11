import { Link, Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext, useEffect, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";

export default function Layout(
    {toastQueue, setToastQueue}:
    {toastQueue:IToast[], setToastQueue:React.Dispatch<React.SetStateAction<IToast[]>>}
) {
    const {isBusy, user} = useContext(AppContext);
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