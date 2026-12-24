import type ITheme from "../../features/theme/model/ITheme";
import typographyNunito from "./TypographyNunito";

const themeDark:ITheme = {
    colorScheme: {
        surface:              "#323232",
        surfaceDim:           "#dddddd77",
        primary:              "#8b1793",
        onPrimary:            "#202020",
        secondary:            "#2525AA",
        onSecondary:          "#202020",
        tertiary:             "#1c7229",
        onTertiary:           "#202020",
        error:                "#932717",
        onError:              "#202020",
        surfaceContainerHigh: "#404040",
        onSurface:            "#F0F0F0"
    },
    typography: typographyNunito,
}

export default themeDark;
