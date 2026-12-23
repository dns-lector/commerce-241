import { useContext } from "react";
import { ButtonTypes, SiteButton } from "../../features/site_button/ui/SiteButton";
import AppContext from "../../features/context/lib/AppContext";

export default function About() {
    const {showModal, addToast} = useContext(AppContext);

    const onPrimaryClick = () => {
        showModal({
            title: "This is modal title mean the headliner",
            message: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet alias ratione commodi cupiditate perspiciatis, praesentium esse fugit recusandae tempora quam velit dolores dolorem saepe voluptatibus vel impedit labore nisi quod.",
            isCancellable: true,
        })
    };
    const onSecondaryClick = () => {
        showModal({
            title: "This is modal title mean the headliner",
            message: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet alias ratione commodi cupiditate perspiciatis, praesentium esse fugit recusandae tempora quam velit dolores dolorem saepe voluptatibus vel impedit labore nisi quod.",
            buttons: [
                {title: "Придбати", type: ButtonTypes.primary, action: () => {addToast({message: "Замовлення оформлене"})}},
                {title: "Відкласти", type: ButtonTypes.secondary},
            ]
        })
    };
    const onDangerClick = () => {
        showModal({
            title: "This is modal title mean the headliner",
            message: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet alias ratione commodi cupiditate perspiciatis, praesentium esse fugit recusandae tempora quam velit dolores dolorem saepe voluptatibus vel impedit labore nisi quod.",
            buttons: [
                <SiteButton title="Замовити" />,
                <SiteButton title="Додати" buttonType={ButtonTypes.danger} 
                action={() => {addToast({message: "Додано"})}} />,
            ]
        })
    };

    return <>
    <h1>ITSTEP University</h1>
    <SiteButton action={onPrimaryClick} buttonType={ButtonTypes.primary} title="Primary" />
    <SiteButton action={onSecondaryClick} buttonType={ButtonTypes.secondary} title="Secondary" />
    <SiteButton action={onDangerClick} buttonType={ButtonTypes.danger} title="Danger" />
    <SiteButton buttonType={ButtonTypes.disabled} title="Disabled" />
    </>;
}
