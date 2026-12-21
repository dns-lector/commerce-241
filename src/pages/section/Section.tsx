import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import './ui/Section.css';
import ProductCard from "./ui/ProductCard";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";
import type ICategoryItem from "../../entities/category/model/ICategoryItem";

export default function Section() {
    const {slug, page} = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<ICategory[]>([]);

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    useEffect(() => {
        if(slug) {
            // console.log("Start loading", slug, Number(page || 1));
            setLoading(true);
            SectionApi
            .getBySlug(slug, Number(page || 1))
            .then(setSection)
            .catch(_ => {
                setSection(undefined);
            })
            .finally(() => setLoading(false));
        }
        else {
            setSection(undefined);
            setLoading(false);
        }
    }, [slug, page]);

    return <>
    {isLoading ? <p>Loading...</p>
    : !section ? <p>Not Found</p>
    : <div>
        <div className="page-container">
            <div className="left-block-container">
                <h1>{section.title}</h1>
                <h3>{section.description}</h3>
            </div>
            <div className="right-block-container">
                <div className="other-sections-scroller">
                    <div className="other-sections">
                        {categories
                        .reduce((acc:ICategoryItem[], ctg) => [...acc, ...ctg.items], [])
                        .filter(item => item.href != slug)
                        .map(item => <Link key={item.id} className="other-section" to={`/section/${item.href}`}>
                            <img src={item.imageUrl} />
                            <p>{item.subtitle}</p>
                        </Link>)
                        }
                    </div>
                </div>
                <div className="products-container">
                    {section.products.map(p => <ProductCard key={p.id} product={p} />)}
                </div>

                {section.pagination && <div className="products-paginator">
                    {(section.pagination?.page ?? 1) == 1
                    ? <span className="material-symbols-outlined paginator-prev-link paginator-prev-disabled">arrow_back_ios</span>
                    : <Link to={`/section/${section.slug}/${(section.pagination?.page ?? 2) - 1}`} className="paginator-prev-link">
                        <span className="material-symbols-outlined">arrow_back_ios</span>
                      </Link>
                    }
                    {(section.pagination?.page ?? 1) == 1
                    ? <span className="paginator-page-link paginator-link-active">1</span>
                    : <Link className={"paginator-page-link"} 
                            to={`/section/${section.slug}`}>1</Link>
                    }
                    {(section.pagination?.page ?? 1) > 3 && 
                        <span className="paginator-ellipsis">...</span>}
                    
                    {(section.pagination?.page ?? 1) > 2  && <Link className={"paginator-page-link"} 
                        to={`/section/${section.slug}/${(section.pagination?.page ?? 2) - 1}`}>{(section.pagination?.page ?? 2) - 1}</Link>
                    }

                    {(section.pagination?.page ?? 1) >= 2 && (section.pagination?.page ?? 1) < section.pagination.totalPages && 
                        <span className="paginator-page-link paginator-link-active">{(section.pagination?.page ?? 1)}</span>}

                    {(section.pagination?.page ?? 1) < section.pagination.totalPages - 1 && <Link className={"paginator-page-link"} 
                        to={`/section/${section.slug}/${(section.pagination?.page ?? 1) + 1}`}>{(section.pagination?.page ?? 1) + 1}</Link>
                    }

                    {(section.pagination?.page ?? 1) == 1 && section.pagination.totalPages >= 3 && <Link className={"paginator-page-link"} 
                        to={`/section/${section.slug}/3`}>3</Link>}

                    {(section.pagination?.page ?? 1) < section.pagination.totalPages - 2 && 
                        <span className="paginator-ellipsis">...</span>}
                    
                    {(section.pagination?.page ?? 1) == section.pagination?.totalPages
                    ? <span className="paginator-page-link paginator-link-active">{section.pagination?.totalPages}</span>
                    : <Link className={"paginator-page-link"} 
                            to={`/section/${section.slug}/${section.pagination?.totalPages}`}>{section.pagination?.totalPages}</Link>
                    }

                    {(section.pagination?.page ?? 1) == section.pagination?.totalPages
                    ? <span className="material-symbols-outlined paginator-next-link paginator-prev-disabled">arrow_forward_ios</span>
                    : <Link to={`/section/${section.slug}/${(section.pagination?.page ?? 1) + 1}`} className="paginator-next-link">
                        <span className="material-symbols-outlined">arrow_forward_ios</span>
                      </Link>
                    }
                </div>}
            </div>            
        </div>
    </div>
    }
    </>;
}

/*

< [1] 2 3 ... 12 >
< 1 [2] 3 ... 12 >
< 1 2 [3] 4 ... 12 >
< 1 ... 3 [4] 5 ... 12 >
< 1 ... 9 [10] 11 12 >
< 1 ... 10 [11] 12 >
< 1 ... 10 11 [12] >

Д.З. Додати до блоку з переліком категорій на сторінці розділу
(section) кнопки прокрутки в лівий та правий боки. 
Реалізувати їх роботу.

Д.З. Відкоригувати умови для частин пагінатора.
Провести випробування на даних різного об'єму:
лише 1 сторінка
2 сторінки
3 сторінки
і т.д.
*/