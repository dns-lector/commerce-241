import { useContext, useEffect, useState } from "react";
import './ui/Auth.css';
import UserApi from "../../entities/user/api/UserApi";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import { ButtonTypes, SiteButton } from "../../features/site_button/ui/SiteButton";
import UserService from "../../entities/user/lib/UserService";

export default function Auth() {
    // вилучаємо дані з провайдера контексту (див. App.tsx)
    const {user, setUser, setBusy} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        if(user) {
            navigate("/profile");
        }
    }, [user]);

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [isRemember, setRemember] = useState(false);

    const isFormValid = login.length > 2 && password.length > 2;

    const onAuthClick = () => {
        setBusy(true);
        UserApi.authenticate(login, password)
        .then((u) => {
            if(u) {
                if(isRemember) {
                    // зберігаємо одержані дані до локального сховища
                    UserService.saveLocal(u);
                }
                setUser(u);
            }
            else {
                alert("У вході відмовлено. Перевірте введені дані");
            }
        })
        .catch((err) => {
            console.error(err);
            alert("Помилка передачі даних. Спробуйте пізніше");
        })
        .finally(() => setBusy(false));
    };

    return <div className="auth-page-container">
    <h1>Вхід&nbsp;до&nbsp;профілю</h1>

    <input type="text" placeholder="Логін" className="auth-input"
        value={login} onChange={e => setLogin(e.target.value)} />

    <input type="password" placeholder="********" className="auth-input"
        value={password} onChange={e => setPassword(e.target.value)} />

    <div className="auth-input">
        <input type="checkbox" checked={isRemember} id="remember"
            onChange={e => setRemember(e.target.checked)} />
        <label htmlFor="remember">Запам'ятати мене</label>
    </div>

    <SiteButton 
        buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
        title="Вхід"
        action={isFormValid ? onAuthClick : undefined} />
    </div>;
}
/*
Реактивні форми - форми з миттєвою реакцією на дії користувача. 
Основна ідея - опрацьовувати усі події зміни (onChange) елементів
форми та контролювати стан елементів з прийняттям рішення щодо 
активації підсумкової кнопки. 


Д.З. Реалізувати покращену валідацію форми автентифікації
- додати перевірку логіна на відсутність спец.символів у т.ч. пробілів
- для паролю - класичний набір вимог
* використати подію blur (втрата фокусу) за цією подією виводити
   результати валідації поля

*/