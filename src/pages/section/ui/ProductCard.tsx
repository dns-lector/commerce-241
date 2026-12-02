import type IProduct from "../../../entities/section/model/IProduct";

export default function ProductCard({product}:{product:IProduct}) {
    return <div className="product-card">
        <div className="product-card-banner">
            {product.banner && <span>{product.banner}</span>}
        </div>
    </div>
}