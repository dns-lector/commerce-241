export default class Base64 {
    static #textEncoder = new TextEncoder();
    static #textDecoder = new TextDecoder();

    // https://datatracker.ietf.org/doc/html/rfc4648#section-4
    static encode(str:string):string { 
        return btoa(String.fromCharCode(...Base64.#textEncoder.encode(str)));
    }
    static decode(str:string):string { 
        return Base64.#textDecoder.decode(Uint8Array.from(atob(str), c => c.charCodeAt(0)));
    }
    
    // https://datatracker.ietf.org/doc/html/rfc4648#section-5
    static encodeUrl(str:string):string {
        return this.encode(str).replace(/\+/g, '-').replace(/\//g, '_'); 
    } 
    static decodeUrl(str:string):string {
        return this.decode(str.replace(/\-/g, '+').replace(/\_/g, '/'));
    }
}
/*
Кодування (транспортні кодування) - перетворення даних
довільного вмісту для підготовки їх передачі через протоколи,
які містять власні зарезервовані символи.
Деякі кодування називають через їх набір символів:
Base-16 також відомий як НЕХ (гексадецимальне подання)
Base-32
Base-64 - існує декілька варіантів (див. посилання вище)
Base-128 - ASCII (базовий)

10101101 00110010 10100101   - 3 октети
101011 010011 001010 100101  - 4 по 6 біт
  r      T       K     l     

rTKl - код початкових 24 біт (3 октетів)
символи вирівнювання - у випадках, коли біти октетів
не є кратними до 6
= - "стерти останні 2 цифри (біти)"
== - "стерти останні 4 цифри (біти)"
*/