import type ICategory from "../model/ICategory"

export default class CategoryApi {

    static getAll(): Promise<ICategory[]> {
        return new Promise<ICategory[]>( (resolve, reject) => {
            setTimeout(() => {resolve(categories)}, 600);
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
                href: ""
            },
            {
                id: "1-2",
                imageUrl: "/mock/1-2.jpg",
                subtitle: "Hard drives",
                href: ""
            },
            {
                id: "1-3",
                imageUrl: "/mock/1-3.jpg",
                subtitle: "Cameras",
                href: ""
            },
            {
                id: "1-4",
                imageUrl: "/mock/1-4.jpg",
                subtitle: "Video games",
                href: ""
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
                href: ""
            },
            {
                id: "2-2",
                imageUrl: "/mock/2-2.jpg",
                subtitle: "Trackers",
                href: ""
            },
            {
                id: "2-3",
                imageUrl: "/mock/2-3.jpg",
                subtitle: "Equipment",
                href: ""
            },
            {
                id: "2-4",
                imageUrl: "/mock/2-4.jpg",
                subtitle: "Deals",
                href: ""
            }
        ]
    }
];
/*
Д.З. Стилізувати заголовок та підвал сайту за
зразком Amazon.com
*/