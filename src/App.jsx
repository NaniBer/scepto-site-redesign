import { useEffect } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import SocialRail from "./components/SocialRail.jsx";
import { ContentProvider } from "./data/ContentContext.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Industries from "./pages/about/Industries.jsx";
import Industry from "./pages/about/Industry.jsx";
import Organizations from "./pages/about/Organizations.jsx";
import HowWeWork from "./pages/about/HowWeWork.jsx";
import Departments from "./pages/about/Departments.jsx";
import Products from "./pages/Products.jsx";
import ProductCategory from "./pages/ProductCategory.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx";
import News from "./pages/News.jsx";
import NewsDetail from "./pages/NewsDetail.jsx";
import Admin from "./pages/Admin.jsx";
import RouteMeta from "./components/RouteMeta.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");
  return (
    <ContentProvider>
      <div className="bg-bg text-ink font-body min-h-screen antialiased">
        <ScrollToTop />
        <RouteMeta />
        <ScrollProgress />
        {!isAdmin && <Header />}
        <main key={pathname} className="page-fade">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/industries" element={<Industries />} />
            <Route path="/about/industries/:slug" element={<Industry />} />
            <Route path="/about/organizations" element={<Organizations />} />
            <Route path="/about/how-we-work" element={<HowWeWork />} />
            <Route path="/about/brands" element={<Navigate to="/about" replace />} />
            <Route path="/about/departments" element={<Departments />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:category" element={<ProductCategory />} />
            <Route path="/products/:category/:slug" element={<ProductDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        {!isAdmin && <Footer />}
        {!isAdmin && <SocialRail />}
      </div>
    </ContentProvider>
  );
}
