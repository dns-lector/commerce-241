import type ICategoryItem from "./ICategoryItem";

export default interface ICategory {
    id: string,
    title: string;
    items: ICategoryItem[];
}

/*
У TS (TypeScript) інтерфейси (interfaces) використовуються 
для визначення структури об'єктів, класів або функцій. 
Моделі даних - класи/інтерфейси, як задають структуру даних
*/