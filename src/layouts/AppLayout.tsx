import { NavLink, Outlet, useLocation, useNavigate } from "react-router"
import { router } from "../Router"

//import './AppLayout.css'
//import styles from './AppLayout.module.css'
import HeaderPage from "@/components/HeaderPage/HeaderPage"

const useRoutes = () => {
    return router.routes[0].children
}

/**
 * - Personnaliser le titre selon la route
 * - clique retour renvoie sur home
 * - enlever le bouton retour sur la page d'accueil
 * - Refactoriser en hook
 *
 *
 * @example
 * const { title, isHome, goBack } = useHeaderNavigation()
 */
const useHeaderNavigation = () => {

    const routes = useRoutes()
    const location = useLocation()
    const navigate = useNavigate()

    const isHome = location.pathname === "/"

    const currentRoute = routes?.find(route => route.path === location.pathname)

    return {
        title: currentRoute?.handle?.title || "Erreur",
        isHome,
        goBack: () => navigate(-1)
    }
}

const AppLayout = () => {

   /*
   const stylesDiv = {
        padding: "1rem",
        backgroundColor: "#f0f0f0",
        marginBottom: "1rem"
    }
    */

    const routes = useRoutes()

    const { title, isHome, goBack } = useHeaderNavigation()

    return (
        <div className="d-flex flex-column min-vh-100 bg-body-tertiary">

            {/* Barre de navigation : NavLink ajoute automatiquement la classe "active" */}
            <nav className="navbar navbar-expand bg-dark shadow-sm" data-bs-theme="dark">
                <div className="container">
                    <span className="navbar-brand fw-bold">RJS</span>
                    <ul className="navbar-nav">
                        {
                            routes!.map((route) => (
                                <li className="nav-item" key={route.path}>
                                    <NavLink className="nav-link" to={route.path!}>
                                        {route.handle?.title}
                                    </NavLink>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </nav>

            {/* En-tête de page */}
            <header className="bg-body border-bottom">
                <div className="container py-3">
                    <HeaderPage children={title} onGoBack={goBack} showBackButton={!isHome} />
                </div>
            </header>

            {/* Contenu de la page courante */}
            <main className="container py-4 flex-grow-1">
                <Outlet />
            </main>

            <footer className="bg-body border-top py-3">
                <div className="container text-center small text-body-secondary">
                    RJS Workshop
                </div>
            </footer>
        </div>
    )
}

export default AppLayout
