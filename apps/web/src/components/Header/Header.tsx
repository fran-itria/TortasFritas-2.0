import { ProfileIcon } from "../../app/Icons";
import logo from "../../assets/logo.png";
import style from "./Header.module.css";

export default function Header() {

    return <header>
        <div>
            <img src={logo} className={style.logo} />
            <h2>Tortas Fritas FT</h2>
        </div>
        <button>
            <ProfileIcon color="var(--on-primary)" />
        </button>
    </header>
}