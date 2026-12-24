import type ITheme from "../../features/theme/model/ITheme";
import typographyNunito from "./TypographyNunito";

const themeLight:ITheme = {
    colorScheme: {
        surface:              "#FEFEFE",
        surfaceDim:           "#dddddd77",
        primary:              "#8b1793",
        onPrimary:            "#FEFEFE",
        secondary:            "#2525AA",
        onSecondary:          "#FAFAFA",
        tertiary:             "#1c7229",
        onTertiary:           "#F9F9F9",
        error:                "#932717",
        onError:              "#FBFBFB",
        surfaceContainerHigh: "#707070",
        onSurface:            "#323232"
    },
    typography: typographyNunito,
}

export default themeLight;
