import type { FC, ReactNode } from "react";


interface HeaderProps{
    onClick?: () => void,
    children: ReactNode
}


/**
 * Ceci est un composant React
 *
 * @see {@link https://react.dev}
 *
 * @example
 * <Header onClick={()=> null}>TITLE</Header>
 *
 */
const Header:FC<HeaderProps> = ({ onClick, children }) => {

    return (
        <header className="mb-2">
            <h1 className="display-5 fw-bold" onClick={onClick}>{children}</h1>
        </header>
    );
};

export default Header;
