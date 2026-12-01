import { useEffect, useState } from "react";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";
import { Link } from "react-router-dom";

export default function Home() {
    const [categories, setCategories] = useState<ICategory[]>([]);

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    return <>
    <h1>Hello, World!</h1>
    {categories.map((ctg) => <div key={ctg.id} className="category-block">
        {ctg.items.map((item) => <div key={item.id} className="category-item">
            <Link to="">
                <img src={item.imageUrl} />
                <span>{item.subtitle}</span>
            </Link>
        </div>)}
    </div>)}
    </>;
}
