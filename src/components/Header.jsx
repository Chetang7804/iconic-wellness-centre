import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, Search, X } from 'lucide-react';
import { siteData } from '../data/siteData';

export const Header = () => {
  const [desktopDrawerOpen, setDesktopDrawerOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setDesktopDrawerOpen(false);
    setMobileDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDesktopDrawerOpen(false);
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setDesktopDrawerOpen(false);
    setMobileDrawerOpen(false);
    navigate(trimmed ? `/website/search?search=${encodeURIComponent(trimmed)}` : '/website/search');
  };

  const renderSearchForm = () => (
    <form
      onSubmit={handleSearchSubmit}
      className="o_searchbar_form s_searchbar_input"
      action="/website/search"
      method="get"
    >
      <div role="search" className="mb-4 o_search_input_group input-group">
        <input
          type="search"
          name="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border-0 rounded-start-pill ps-4 search-query form-control oe_search_box"
          placeholder="Search..."
          aria-label="Search"
        />
        <button
          type="submit"
          aria-label="Search"
          title="Search"
          className="rounded-end-pill pe-4 btn btn-light oe_search_button"
        >
          <Search size={16} strokeWidth={2} />
        </button>
      </div>
    </form>
  );

  const renderNavMenu = (onNavigate) => (
    <ul role="menu" className="nav navbar-nav top_menu list-unstyled p-0 m-0 mt-4">
      {siteData.nav.links.map((item) => {
        const isActive = location.pathname === item.to;
        return (
          <li
            key={item.to}
            role="presentation"
            className="nav-item border-top border-bottom px-0"
            style={{ borderColor: 'rgba(255,255,255,0.15)' }}
          >
            <Link
              role="menuitem"
              to={item.to}
              onClick={onNavigate}
              className={`nav-link p-3 text-wrap ${isActive ? 'active' : ''}`}
            >
              <span>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const renderContactInfo = () => (
    <div className="s_text_block mt-3">
      <a className="nav-link o_nav-link_secondary" href={siteData.brand.drawerPhoneHref}>
        <small className="inline-flex items-center gap-2">
          <Phone size={14} />
          <span>{siteData.brand.phone}</span>
        </small>
      </a>
      <a href={siteData.brand.emailHref} className="nav-link o_nav-link_secondary mt-1">
        <small className="inline-flex items-center gap-2">
          <Mail size={14} />
          <span>{siteData.brand.email}</span>
        </small>
      </a>
    </div>
  );

  return (
    <header id="top" data-name="Header" className="o_header_standard o_no_autohide_menu">
      {/* Desktop Header (>= 992px) */}
      <nav
        data-name="Navbar"
        aria-label="Main"
        className="navbar navbar-light o_colored_level o_cc d-none d-lg-block"
      >
        <div id="o_main_nav" className="o_main_nav o_grid_header_3_cols container py-0">
          <button
            type="button"
            onClick={() => setDesktopDrawerOpen(true)}
            aria-controls="top_menu_collapse"
            aria-expanded={desktopDrawerOpen}
            aria-label="Toggle navigation"
            className="navbar-toggler btn me-auto p-2 justify-self-start"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <Link
            data-name="Navbar Logo"
            to="/"
            className="navbar-brand logo mx-auto justify-self-center"
          >
            <span role="img" aria-label={`Logo of ${siteData.brand.name}`} title={siteData.brand.name}>
              <img
                src={siteData.brand.logoUrl}
                className="img img-fluid"
                width={95}
                height={40}
                alt={siteData.brand.name}
              />
            </span>
          </Link>

          <ul className="o_header_hamburger_right_col navbar-nav flex flex-row gap-2 items-center ms-auto list-none p-0 m-0 justify-self-end">
            <li className="o_no_autohide_item">
              <Link to={siteData.nav.signIn.to} className="o_navlink_background btn text-reset">
                {siteData.nav.signIn.label}
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile & Tablet Header (< 992px) */}
      <nav
        data-name="Navbar"
        aria-label="Mobile"
        className="navbar navbar-light o_colored_level o_cc o_header_mobile d-block d-lg-none"
      >
        <div className="o_main_nav container">
          <div className="flex flex-grow">
            <Link data-name="Navbar Logo" to="/" className="navbar-brand logo">
              <span role="img" aria-label={`Logo of ${siteData.brand.name}`} title={siteData.brand.name}>
                <img
                  src={siteData.brand.logoUrl}
                  className="img img-fluid"
                  width={95}
                  height={40}
                  alt={siteData.brand.name}
                />
              </span>
            </Link>
          </div>
          <button
            className="nav-link btn p-2 text-white"
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-controls="top_menu_collapse_mobile"
            aria-expanded={mobileDrawerOpen}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>
      </nav>

      {/* Backdrop for Offcanvas */}
      {(desktopDrawerOpen || mobileDrawerOpen) && (
        <div
          className="o_offcanvas_backdrop"
          onClick={() => {
            setDesktopDrawerOpen(false);
            setMobileDrawerOpen(false);
          }}
        />
      )}

      {/* Desktop Offcanvas Left Drawer */}
      <div
        id="top_menu_collapse"
        role="dialog"
        aria-modal={desktopDrawerOpen}
        aria-label="Navigation Menu"
        className={`offcanvas offcanvas-start o_navbar_mobile ${desktopDrawerOpen ? 'show' : ''}`}
        style={{ visibility: desktopDrawerOpen ? 'visible' : 'hidden' }}
      >
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn-close"
            onClick={() => setDesktopDrawerOpen(false)}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav list-unstyled p-0 m-0">
            <li>{renderSearchForm()}</li>
            <li>{renderNavMenu(() => setDesktopDrawerOpen(false))}</li>
            <li>{renderContactInfo()}</li>
          </ul>
          <ul className="navbar-nav gap-2 mt-4 w-full list-unstyled p-0 m-0">
            <li>
              <a
                href={siteData.nav.drawerCta.href}
                className="btn btn-primary w-full"
              >
                {siteData.nav.drawerCta.label}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Offcanvas Right Drawer */}
      <div
        id="top_menu_collapse_mobile"
        role="dialog"
        aria-modal={mobileDrawerOpen}
        aria-label="Mobile Navigation Menu"
        className={`offcanvas offcanvas-end o_navbar_mobile ${mobileDrawerOpen ? 'show' : ''}`}
        style={{ visibility: mobileDrawerOpen ? 'visible' : 'hidden' }}
      >
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn-close"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav list-unstyled p-0 m-0">
            <li>{renderSearchForm()}</li>
            <li>{renderNavMenu(() => setMobileDrawerOpen(false))}</li>
            <li>{renderContactInfo()}</li>
          </ul>
          <ul className="navbar-nav flex flex-col gap-2 mt-4 w-full list-unstyled p-0 m-0">
            <li className="o_no_autohide_item">
              <Link
                to={siteData.nav.signIn.to}
                onClick={() => setMobileDrawerOpen(false)}
                className="nav-link o_nav_link_btn w-full block text-center"
              >
                {siteData.nav.signIn.label}
              </Link>
            </li>
            <li>
              <a
                href={siteData.nav.drawerCta.href}
                className="btn btn-primary w-full"
              >
                {siteData.nav.drawerCta.label}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};
