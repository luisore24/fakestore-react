import { NavLink, Outlet } from "react-router-dom"

const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans font-semibold">
            <div className="flex justify-center">
                <nav className="fixed top-0 w-5/6 bg-sky-500/50 text-white h-20 rounded-xl my-10">
                    <div className="flex justify-between items-center px-5 py-7">
                        <h1>Fake Store</h1>
                        <div className="flex justify-center items-center gap-3">
                            <NavLink
                                to="/"
                                className={({ isActive }) => isActive ? "text-[#FF8C00] font-extrabold underline" : "text-white"}
                            >
                                INICIO
                            </NavLink>
                            <NavLink
                                to="/product"
                                className={({ isActive }) => isActive ? "text-[#FF8C00] font-extrabold underline" : "text-white"}
                            >
                                PRODUCTOS
                            </NavLink>
                        </div>
                    </div>
                </nav>
            </div>

            <main>
                <Outlet />
            </main>

        </div>
    )
}

export default Layout