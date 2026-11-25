import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV, SOCIALS } from "../data/content.js";
import { useContent } from "../data/ContentContext.jsx";
import { buildAboutMenu } from "../data/aboutMenu.js";
import { buildCategories } from "../data/catalogue.js";
import { SITE_IMAGE_DEFAULTS } from "../data/site-images.js";
import AboutMenu from "./nav/AboutMenu.jsx";
import ContactBar from "./nav/ContactBar.jsx";
import ProductsMenu from "./nav/ProductsMenu.jsx";

const MEGA = { "/about": "about", "/products": "products" };
const DRAWER_TOP = "112px";

function Chevron({ open }) {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Header() {
  const { contact: CONTACT, images, sectors, products } = useContent();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(null);
  const closeTimer = useRef(null);
  const solid = scrolled || open || mega !== null;

  const aboutMenu = buildAboutMenu(sectors);
  const categories = buildCategories(products);
  const aboutImage = images?.aboutShowroom || SITE_IMAGE_DEFAULTS.aboutShowroom;

  const openMega = useCallback((name) => {
    window.clearTimeout(closeTimer.current);
    setMega(name);
  }, []);
  const closeMega = useCallback((delay = 140) => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), delay);
  }, []);

  const firstPath = useRef(pathname);
  useEffect(() => {
    if (firstPath.current === pathname) return;
    firstPath.current = pathname;
    setMega(null);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 420);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setMega(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeAll = () => {
    setMega(null);
    setOpen(false);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 transition-[background-color,backdrop-filter,border-color,box-shadow,transform] duration-500"
        style={{
          backgroundColor: solid ? "color-mix(in srgb, var(--color-deep) 96%, transparent)" : "transparent",
          backdropFilter: solid ? "blur(14px)" : "blur(0px)",
          WebkitBackdropFilter: solid ? "blur(14px)" : "blur(0px)",
          borderBottom: solid ? "1px solid var(--color-line)" : "1px solid transparent",
          boxShadow: scrolled ? "0 10px 30px rgba(0, 0, 0, 0.25)" : "none",
          transform: hidden && !open && !mega ? "translateY(-100%)" : "none",
          zIndex: 100,
        }}
        onMouseLeave={() => closeMega()}
      >
        <ContactBar contact={CONTACT} />
        <div className="shell flex items-center justify-between h-[76px]">
          <Link to="/" aria-label="Scepto Import PLC — home" className="flex items-center">
            <img src={images?.logo || SITE_IMAGE_DEFAULTS.logoOnDark} alt="Scepto Import PLC" className="h-11 w-auto max-w-48 object-contain" fetchPriority="high" />
          </Link>

          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {NAV.map((item) => {
              const name = MEGA[item.to];
              if (!name) {
                return (
                  <NavLink key={item.to} to={item.to} className="nav-link" end={item.to === "/"} onMouseEnter={() => closeMega(0)}>
                    {item.label}
                  </NavLink>
                );
              }
              return (
                <div key={item.to} className="relative" onMouseEnter={() => openMega(name)} onFocus={() => openMega(name)}>
                  <NavLink
                    to={item.to}
                    className="nav-link inline-flex items-center gap-1.5"
                    aria-haspopup="true"
                    aria-expanded={mega === name}
                  >
                    {item.label}
                    <Chevron open={mega === name} />
                  </NavLink>
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-5" onMouseEnter={() => closeMega(0)}>
            <Link to="/contact" className="btn-volt text-sm !py-2.5 !px-5">
              Request a quote
            </Link>
          </div>

          <button
            className="lg:hidden flex flex-col justify-center gap-[7px] p-2 -mr-2 relative"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            style={{ zIndex: 110 }}
          >
            <span className="block w-6 h-0.5 bg-ink transition-transform duration-200" style={{ transform: open ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
            <span className="block w-6 h-0.5 bg-ink transition-opacity duration-200" style={{ opacity: open ? 0 : 1 }} />
            <span className="block w-6 h-0.5 bg-ink transition-transform duration-200" style={{ transform: open ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
          </button>
        </div>

        {mega && (
          <div
            className="mega-panel hidden lg:block border-t border-line"
            onMouseEnter={() => openMega(mega)}
            onMouseLeave={() => closeMega()}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) closeMega(0);
            }}
          >
            {mega === "about" && <AboutMenu items={aboutMenu} image={aboutImage} onNavigate={closeAll} />}
            {mega === "products" && <ProductsMenu categories={categories} onNavigate={closeAll} />}
          </div>
        )}
      </header>

      {open && (
        <div
          style={{
            position: "fixed",
            top: DRAWER_TOP,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "var(--color-deep)",
            zIndex: 90,
            overflowY: "auto",
          }}
        >
          <nav className="shell flex flex-col pt-6 pb-10" aria-label="Mobile">
            {NAV.map((item) => {
              const subs =
                MEGA[item.to] === "about"
                  ? aboutMenu.flatMap((entry) => [{ label: entry.label, to: entry.to }, ...(entry.children || []).map((child) => ({ ...child, nested: true }))])
                  : MEGA[item.to] === "products"
                    ? categories.map((category) => ({ label: category.label, to: `/products/${category.id}` }))
                    : [];
              return (
                <div key={item.to} className="border-b" style={{ borderColor: "var(--color-line)" }}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={closeAll}
                    className="py-4 text-2xl font-display font-semibold flex items-center justify-between"
                    style={({ isActive }) => ({ color: isActive ? "var(--color-volt)" : "var(--color-ink)" })}
                  >
                    {item.label}
                  </NavLink>
                  {subs.length > 0 && (
                    <ul className="pb-4 -mt-1">
                      {subs.map((sub) => (
                        <li key={sub.to}>
                          <Link
                            to={sub.to}
                            onClick={closeAll}
                            className={`block py-2 text-sm text-mist hover:text-volt ${sub.nested ? "pl-8" : "pl-4"}`}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            <div className="flex flex-col gap-3 mt-8">
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={SOCIALS[3].path} />
                </svg>
                WhatsApp us
              </a>
              <Link to="/contact" onClick={closeAll} className="btn-volt w-full">
                Request a quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
