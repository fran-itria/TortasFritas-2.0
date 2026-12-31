import { NavLink } from "react-router";
import { useState } from "react";

export default function FooterNav({ navItems, actualPath }: {
    navItems: {
        title: string;
        to: string;
        Icon: ({ color }: {
            color: string;
        }) => React.JSX.Element;
    }[]
    actualPath: string
}) {
    const [active, setActive] = useState<string>(actualPath || "Inicio")
    return <footer>
        {navItems.map(({ Icon, title, to }) => (
            <NavLink to={to} onClick={() => setActive(title)}>
                <Icon color={active == title ? "var(--icon)" : "var(--text-muted)"} />
                <p style={{ fontSize: '12px' }}>{title}</p>
            </NavLink>
        ))}
    </footer>
}