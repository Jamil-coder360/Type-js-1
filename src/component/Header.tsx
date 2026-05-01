import { Search, User } from "lucide-react";

interface MenuItem {
    id: number;
    link: string;
    text: string;
}

const Header = () => {

    const menuItem: MenuItem[] = [
        {
            id: 1,
            link: "/",
            text: "home"
        },
        {
            id: 2,
            link: "/about",
            text: "about"
        },
        {
            id: 3,
            link: "/contact",
            text: "contact"
        },
        {
            id: 4,
            link: "/info",
            text: "info"
        },
    ]

    return (
        <header>
            <nav className="flex items-center justify-between py-5 px-10 shadow-lg">
                <div>
                    <img src="./logo.svg" alt="" />
                </div>

                <ul className="flex items-center justify-center gap-4">
                    {menuItem.map((item) => (
                        <li key={item.id}>
                            <a href={item.link} className="text-xl font-semibold text-black">{item.text} </a>
                        </li>
                    ))}
                </ul>
                <div className="flex items-center gap-4">

                    <User />
                    <Search />
                </div>
            </nav>
        </header>
    )
}

export default Header