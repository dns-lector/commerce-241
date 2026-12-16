import { useContext, useEffect } from "react";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import UserService from "../../entities/user/lib/UserService";
import CartSerice from "../../entities/cart/lib/CartService";

export default function Profile() {
    const {user, setUser, setActiveCart} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        if(!user) {
            navigate("/auth");
        }
    }, [user]);

    const onExitClick = () => {
        if(confirm("Підтверджуєте вихід та видалення кошику?")) {
            UserService.deleteLocal();
            setUser(undefined);
            CartSerice.deleteLocal();
            setActiveCart(CartSerice.emptyCart);
        }
    };

    return <>
    <h1>Мій кабінет</h1>
    <img src={user?.imageUrl} />
    <button onClick={onExitClick}>Вихід</button>
    </>;
}