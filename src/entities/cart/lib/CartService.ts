import Base64 from "../../../shared/base64/Base64";
import type IProductVersion from "../../section/model/IProductVersion";
import type ICart from "../model/ICart";

export default class CartSerice {
    cart: ICart;
    setCart: React.Dispatch<React.SetStateAction<ICart>>;
    
    constructor(cart:ICart, setCart:React.Dispatch<React.SetStateAction<ICart>>) {
        this.cart = cart;
        this.setCart = setCart;
    }

    isInCart(pv:IProductVersion):boolean {
        return !!this.cart.items.find(i => i.productVersion.id == pv.id);
    }

    addProductVersion(pv:IProductVersion):boolean {
        if(this.isInCart(pv)) return false;
        const newCart:ICart = {
            ...this.cart, 
            items: [
                ...this.cart.items, 
                {
                    id: Math.random().toString(), 
                    productVersion: pv,
                    quantity: 1,
                    price: pv.price,
                }
            ],
        };
        // будь-яка зміна кошику потребує перерахунку усіх цін в своєму складі.
        CartSerice.calcPrices(newCart);
        // ------------------
        this.setCart(newCart);
        return true;
    }

    static #cartKey:string = "cart-241";
    
    static saveLocal(cart:ICart):void {
        window.localStorage.setItem(
            CartSerice.#cartKey,
            Base64.encode( JSON.stringify(cart) )
        );
    }

    static loadLocal():ICart|undefined {
        let cart = window.localStorage.getItem(
            CartSerice.#cartKey
        );
        if(cart == null) return undefined;
        return JSON.parse( Base64.decode(cart) );
    }
    
    static deleteLocal():void {
        window.localStorage.removeItem(
            CartSerice.#cartKey
        );
    }

    static calcPrices(cart:ICart) {
        // будь-яка зміна кошику потребує перерахунку усіх цін в своєму складі.
        let cartPrice = 0;
        for(let ci of cart.items) {
            let ciPrice = 0;
            if(ci.quantity > 2) {
                // знижка на кількість (більше за 3)
                ciPrice = ci.productVersion.price * ci.quantity * 0.9;
            }
            else {
                ciPrice = ci.productVersion.price * ci.quantity;
            }
            ci.price = ciPrice;
            cartPrice += ciPrice;
        }
        cart.price = cartPrice;
    }

    static get emptyCart():ICart {
        return {
            id: "0",
            closedAt: null,
            openedAt: "",
            closeStatus: null,
            items: [],
            price: 0,
        };
    }
}
