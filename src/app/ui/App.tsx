import { useEffect, useState } from "react";
import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";
import type IToast from "../../features/toast/model/IToast";
import type ICart from "../../entities/cart/model/ICart";
import CartSerice from "../../entities/cart/lib/CartService";
import CartService from "../../entities/cart/lib/CartService";
import Modal from "./Modal";
import type IModal from "../../features/modal/model/IModal";
import themeLight from "./ThemeLight";
import type ITheme from "../../features/theme/model/ITheme";

export default function App() {
  const [user, setUser] = useState<IUser|undefined>();
  const [isBusy, setBusy] = useState<boolean>(false);
  const [cart, setCart] = useState<ICart>(CartSerice.emptyCart);
  const [toastQueue, setToastQueue] = useState<IToast[]>([]);
  const addToast = (toast:IToast):void => {
    if(!toast.id) {
      toast.id = Math.random();
    }
    if(toast.isUrgent) {
      setToastQueue([toast, ...toastQueue]);
    }
    else {
      setToastQueue([...toastQueue, toast]);
    }
  };
  const [modal, setModal] = useState<IModal>();
  const [theme, setTheme] = useState<ITheme>(themeLight);

  // при запуску застосунку перевіряємо наявність збережених
  // локальних даних та відновлюємо їх
  useEffect(() => {
    try { setUser(UserService.loadLocal()); }
    catch { UserService.deleteLocal(); }

    try { setCart(CartService.loadLocal() || CartSerice.emptyCart); }
    catch { CartService.deleteLocal(); }

    // повернення хуку - дія яка буде виконана при його завершенні
    // для стартового хуку - це дія на завершення застосунку
    return () => {
      // alert("Exit and save " + JSON.stringify( cart ));
      // CartSerice.saveLocal(cart);
    };
  }, []);

  useEffect(() => {
    CartSerice.saveLocal(cart);
  }, [cart]);

  const cartService = new CartService(cart, setCart);

  return <AppContext.Provider value={{theme, setTheme, showModal:setModal, cartService, activeCart:cart, setActiveCart:setCart, addToast, isBusy, setBusy, user, setUser}}>
    <Router toastQueue={toastQueue}  setToastQueue={setToastQueue} />
    {modal && <Modal modal={modal} setModal={setModal} />}
  </AppContext.Provider>;
}
/*
Toast - повідомлення, що з'являється на певний час,
після чого зникає автоматично. Історично розміщувалось
в низу екрана і з'являлось "виїжджаючи" з-поза меж,
за що отримало назву (тост - як з тостера).
Задача: реалізувати систему повідомлень, передбачити
різний час демонстрації, а також чергу відображення 
за умови одночасного надходження декількох повідомлень,
стилізацію в різному представленні (інформація, помилка тощо)

Модальні повідомлення - (на заміну alert,...) - такі, що
блокують роботу з застосунком до реакції користувача. 

Toast: model[]
model: {
  message, (+ title, + icon, + action/href)
  interval,
  isUrgent
}


Д.З. Додати перевірку того, що токен користувача є дійсним
при відновленні збережених даних. За умови, якщо токен 
добігає терміну, видаляти збережені дані та не входити до 
автентифікованого режиму.
*/