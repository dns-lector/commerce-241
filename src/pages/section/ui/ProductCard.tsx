import type IProduct from "../../../entities/section/model/IProduct";
import './ProductCard.css';

export default function ProductCard({product}:{product:IProduct}) {
    return <div className="product-card">
        <div className="product-card-banner">
            {product.banner && <span>{product.banner}</span>}
        </div>
        <div className="product-card-img">
            <img src={`/mock/${product.imageUrl}`} />
        </div>
        {product.versions.length > 1 &&
        (!product.versions[0].color
        ? <i>{product.versions.length} options</i>
        : <div className="product-card-versions">
            {product.versions.map(v => <div 
                key={v.id} 
                className="color-version" 
                style={{backgroundColor: v.color || 'transparent'}}
            ></div>)}
        </div>)}
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        
    </div>
}
/*
Д.З. На карточці товарів додати інформацію про 
- рейтинг (зірки + числові дані)
- загальні продажі (з округленням до фрази як-то 10К+)
До звіту з ДЗ прикладати скріншоти
*/