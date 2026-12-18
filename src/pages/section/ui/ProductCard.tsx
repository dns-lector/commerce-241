import { useContext } from "react";
import type IProduct from "../../../entities/section/model/IProduct";
import { ButtonTypes, SiteButton } from "../../../features/site_button/ui/SiteButton";
import './ProductCard.css';
import AppContext from "../../../features/context/lib/AppContext";
import { Link, useNavigate } from "react-router-dom";

export default function ProductCard({product}:{product:IProduct}) {
    const {cartService} = useContext(AppContext);
    const navigate = useNavigate();

    const isInCart:boolean = cartService.isInCart(product.versions[0]) ;

    const toCartClick = () => {
        // якщо товар вже є у кошику, то клік переводить до сторінки
        // кошику. Якщо ні, то додає товар, створює Тост
        if(isInCart) {
            navigate('/cart');
        }
        else {
            cartService.addProductVersion({
                ...product.versions[0],
                product
            });
        }
    };

    const toOptionsClick = () => {
        navigate(`/product/${product.slug || product.id}`);
    }

    return <div className="product-card">
        <div className="product-card-banner">
            {product.banner && <span>{product.banner}</span>}
        </div>
        <Link to={`/product/${product.slug || product.id}`} className="product-card-img">
            <img src={`/mock/${product.imageUrl}`} />
        </Link>
        {product.versions.length > 1 
        ? (!product.versions[0].color
            ? <i>{product.versions.length} options</i>
            : <div className="product-card-versions">
                {product.versions.map(v => <div 
                    key={v.id} 
                    className="color-version" 
                    style={{backgroundColor: v.color || 'transparent'}}
                ></div>)}
            </div>)
        : <b><strong>{product.versions[0].price}</strong> грн</b>
        }
        <h3>{product.title}</h3>
        {product.description && <p>{product.description}</p>}

        {product.id}

        { isInCart ? <SiteButton title="До кошику" action={toCartClick} className="product-card-button" buttonType={ButtonTypes.secondary} />
        : product.versions.length == 1 ? <SiteButton title="Придбати" action={toCartClick} className="product-card-button" />
        : <SiteButton title="До опцій" action={toOptionsClick} className="product-card-button" buttonType={ButtonTypes.danger} />
        }
    </div>
}
/*
Д.З. На карточці товарів додати інформацію про 
- рейтинг (зірки + числові дані)
- загальні продажі (з округленням до фрази як-то 10К+)
До звіту з ДЗ прикладати скріншоти

Д.З. На карточці товарів додати інформацію про 
діапазон цін по його версіях:
 - якщо версія одна, то виводиться одна ціна (зроблено)
 - якщо версій декілька, то
  = якщо у всіх ціни однакові, то виводити цю одну ціну
  = якщо різні, то виводити діапазон цін (min - max)
    * якщо реалізовано вибір конкретної версії, то виводити
      окремо її ціну
*/