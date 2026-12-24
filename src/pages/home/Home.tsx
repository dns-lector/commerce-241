import { useContext, useEffect, useState } from "react";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";
import { Link } from "react-router-dom";
import './ui/Home.css';
import AppContext from "../../features/context/lib/AppContext";

export default function Home() {
    const {setBusy, theme} = useContext(AppContext);
    const [categories, setCategories] = useState<ICategory[]>([]);

    useEffect(() => {
        setBusy(true);
        CategoryApi.getAll()
        .then(setCategories)
        .finally(() => setBusy(false));
    }, []);

    return <>
    <h1 style={theme.typography.headlineMediumEmphasized}>
        Вітаємо у крамниці!
    </h1>
    <div className="category-container">
    {categories.map((ctg) => <div key={ctg.id} className="category-block">
        <h2><span>{ctg.title}</span> <span>{"\u276F"}</span></h2>
        {ctg.items.map((item) => <div key={item.id} className="category-item">
            <Link to={`/section/${item.href}`}>
                <img src={item.imageUrl} />
                <span>{item.subtitle}</span>
            </Link>
        </div>)}
    </div>)}
    </div>
    </>;
}
