import type IColorScheme from "./IColorScheme";
import type ITypography from "./ITypography";

export default interface ITheme {
    colorScheme: IColorScheme,
    typography: ITypography,
}
/*
Теми - набори "налаштувань" оформлення застосунку, які
задають деталі його зовнішнього вигляду: кольори, 
стилі текстів тощо
*/