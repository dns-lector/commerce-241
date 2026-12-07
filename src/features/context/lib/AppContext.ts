import { createContext } from "react";
import type IAppContext from "../model/IAppContext";

const AppContext = createContext<IAppContext>({
    user: undefined,
    setUser(_) {throw "setUser Not Implemented";}
});

export default AppContext;
