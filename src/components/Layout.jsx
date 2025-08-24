import Header from "../partials/Header";
import Footer from "../partials/Footer";

function Layout({ children }) {
    return(
        <div className="layout">
            <Header />
            <main className="main-content">{children}</main>
            <Footer />
        </div>
    )
}

export default Layout;