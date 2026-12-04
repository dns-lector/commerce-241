import type ICategory from "../model/ICategory"

export default class CategoryApi {
    static #cache: ICategory[] | null = null;

    static getAll(): Promise<ICategory[]> {
        return new Promise<ICategory[]>( (resolve, reject) => {
            if(CategoryApi.#cache != null) {
                resolve(CategoryApi.#cache);
            }
            else {
                setTimeout(() => {
                    CategoryApi.#cache = categories;
                    resolve(CategoryApi.#cache)
                }, 600);
            }
        });
    }
}

const categories: ICategory[] = [
    {
        id: "1",
        title: "Explore electronics deals",
        items: [
            {
                id: "1-1",
                imageUrl: "/mock/1-1.jpg",
                subtitle: "Laptops",
                href: "laptops"
            },
            {
                id: "1-2",
                imageUrl: "/mock/1-2.jpg",
                subtitle: "Hard drives",
                href: "hard-drives"
            },
            {
                id: "1-3",
                imageUrl: "/mock/1-3.jpg",
                subtitle: "Cameras",
                href: "cameras"
            },
            {
                id: "1-4",
                imageUrl: "/mock/1-4.jpg",
                subtitle: "Video games",
                href: "video-games"
            }
        ]
    },
    {
        id: "2",
        title: "Gear up to get fit",
        items: [
            {
                id: "2-1",
                imageUrl: "/mock/2-1.jpg",
                subtitle: "Clothing",
                href: "clothing"
            },
            {
                id: "2-2",
                imageUrl: "/mock/2-2.jpg",
                subtitle: "Trackers",
                href: "trackers"
            },
            {
                id: "2-3",
                imageUrl: "/mock/2-3.jpg",
                subtitle: "Equipment",
                href: "equipment"
            },
            {
                id: "2-4",
                imageUrl: "/mock/2-4.jpg",
                subtitle: "Deals",
                href: "deals"
            }
        ]
    },
    {
        id: "3",
        title: "Fantastic Finds for Home",
        items: [
            {
                id: "3-1",
                imageUrl: "/mock/3-1.jpg",
                subtitle: "Kitchen",
                href: "kitchen"
            },
            {
                id: "3-2",
                imageUrl: "/mock/3-2.jpg",
                subtitle: "Home Decor",
                href: "home-decor"
            },
            {
                id: "3-3",
                imageUrl: "/mock/3-3.jpg",
                subtitle: "Dining",
                href: "dining"
            },
            {
                id: "3-4",
                imageUrl: "/mock/3-4.jpg",
                subtitle: "Smart Home",
                href: "smart-home"
            }
        ]
    }
];
/*
Д.З. Стилізувати заголовок та підвал сайту за
зразком Amazon.com
*/