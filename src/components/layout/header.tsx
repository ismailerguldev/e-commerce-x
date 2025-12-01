import { GeneralStrings } from "@/core/constants/strings"
import { NavbarLinks } from "@/core/constants/links"
import Link from "next/link"
import { ThemeToggle } from "../ThemeToggle"
import styles from "@/core/styles/layout/styles.module.scss"
import CartButton from "../CartButton"
const Header = () => {
    return (
        <header className={styles.header}>
            <Link href="/">
                <span>{GeneralStrings.BrandTitle}</span>
            </Link>
            <nav>
                <ul>
                    {
                        NavbarLinks.map((link) => (
                            <li key={link.id}>
                                <Link href={link.link}>{link.title}</Link>
                            </li>
                        ))
                    }
                    <li>
                        <CartButton />
                    </li>
                    <li>
                        <ThemeToggle />
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header