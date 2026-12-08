import { useContext, useEffect } from "react";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import UserService from "../../entities/user/lib/UserService";

export default function Profile() {
    const {user, setUser} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        if(!user) {
            navigate("/auth");
        }
    }, [user]);

    const onExitClick = () => {
        if(confirm("Підтверджуєте вихід?")) {
            UserService.deleteLocal();
            setUser(undefined);
        }
    };

    return <>
    <h1>Мій кабінет</h1>
    <img src={user?.imageUrl} />
    <button onClick={onExitClick}>Вихід</button>
    </>;
}