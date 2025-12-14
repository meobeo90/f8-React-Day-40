import { List, UsersRound } from "lucide-react";
import { NavLink } from "react-router";

function Navigation() {
    const navItemClass = ({isActive}) => 
        `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200
        ${
            isActive 
            ? "bg-emerald-500 text-white shadow-md"
            : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
        }`
    
    return (
        <div className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200">
            <nav className="h-full p-6 flex flex-col">
                <h2 className="text-2xl font-bold text-emerald-600 mb-10 text-center">
                    Dash Board
                </h2>
                <ul className="flex flex-col gap-4">
                    <li>
                        <NavLink to="/" className={navItemClass}>
                            <List size={20} />
                            <span>Posts List</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/users" className={navItemClass}>
                            <UsersRound size={20}/>
                            <span>Users List</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
     
    )
}
export default Navigation;
