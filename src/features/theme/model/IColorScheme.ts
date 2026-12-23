export default interface IColorScheme {
    primary:              string,
    onPrimary:            string,
    secondary:            string,
    onSecondary:          string,
    tertiary:             string,
    onTertiary:           string,
    surface:              string,
    surfaceDim:           string,
    error:                string,
    onError:              string,
    surfaceContainerHigh: string,
    onSurface:            string,
}
/*
Кольорова схема - набір заздалегідь встановлених
типів (ролей) кольорів різного призначення.
Набір фіксований і задає повний перелік кольорів
застосунку. Зміна кольорової схеми - зміна 
усього переліку.
Одна з традицій формування кольорових схем -
Material Design ver 3 (M3, Material-3)
https://m3.material.io/styles/color/roles
*/