import { useContext } from 'react';
import './SiteButton.css';
import AppContext from '../../context/lib/AppContext';

const ButtonTypes = {
    primary: "primary",
    secondary: "secondary",
    danger: "danger",
    disabled: "disabled",
} as const;

type ButtonTypes = typeof ButtonTypes[keyof typeof ButtonTypes];

function SiteButton(
    {buttonType, title, action, className}:
    {
        buttonType?: ButtonTypes, 
        title: string,
        action?: ()=>void,
        className?: string
} ) {
    const {theme} = useContext(AppContext);

    buttonType ??= ButtonTypes.primary;

    return <button 
                style={{
                    backgroundColor 
                    : buttonType == ButtonTypes.danger    ? theme?.colorScheme.error
                    : buttonType == ButtonTypes.secondary ? theme?.colorScheme.secondary
                    : buttonType == ButtonTypes.disabled  ? theme?.colorScheme.surfaceContainerHigh
                    : theme?.colorScheme.primary,
                    color 
                    : buttonType == ButtonTypes.danger    ? theme?.colorScheme.onError
                    : buttonType == ButtonTypes.secondary ? theme?.colorScheme.onSecondary
                    : buttonType == ButtonTypes.disabled  ? theme?.colorScheme.onSurface
                    : theme?.colorScheme.onPrimary,
                    '--secondary-hover': "#00f",
                } as React.CSSProperties }
                className={`site-button site-button-${buttonType} ${className ?? ''}` }
                onClick={() => {if(action)action();}}>
        {title}
    </button>;
}

export {ButtonTypes, SiteButton}
/*
Д.З. Розшити наявні кольорові схеми - додати кольори
переходів (...Container, ...Fixed, ...FixedDim)
принаймні для Primary
Реалізувати передачу цих кольорів для hover-ефектів
для кнопок SiteButton
https://m3.material.io/styles/color/roles
*/