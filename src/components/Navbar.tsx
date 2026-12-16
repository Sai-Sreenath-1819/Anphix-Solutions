import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import Logo from "../assets/Anphix_Logo_Web.webp";
import { marketingNavigation } from "../constants/marketingContent";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  function isCurrent(to: string) {
    if (to === "/") return pathname === "/" && !hash;
    if (to === "/services" && pathname === "/" && hash === "#services") return true;
    if (to.startsWith("/#")) return pathname + hash === to;
    return pathname === to || pathname.startsWith(to + "/") || (to === "/anphix-learn" && pathname === "/anphix-learn-apply");
  }

  return (
    <header className="anphix-header">
      <div className="marketing-container header-inner">
        <Link className="brand-lockup" to="/" aria-label="Anphix Solutions home">
          <img src={Logo} width={54} height={50} alt="" />
          <span className="brand-name">Anphix <span>Solutions</span></span>
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {marketingNavigation.map(({ label, to }) => (
            <Link key={to} to={to} aria-current={isCurrent(to) ? "page" : undefined} className="header-link">
              {label}
            </Link>
          ))}
        </nav>
        <Link className="marketing-button header-contact" to="/#contact">
          Contact Us <ArrowOutwardIcon fontSize="small" />
        </Link>
        <div className="mobile-menu-toggle">
          <IconButton aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)} sx={{ color: "#fff" }}>
            <MenuIcon />
          </IconButton>
        </div>
      </div>
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: { bgcolor: "#0B1628", color: "#fff", width: "min(340px, 88vw)", padding: 3 },
          },
        }}
      >
        <div className="drawer-heading">
          <strong>Navigation</strong>
          <IconButton aria-label="Close navigation" onClick={() => setOpen(false)} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </div>
        <nav aria-label="Mobile navigation" className="mobile-navigation">
          {marketingNavigation.map(({ label, to }) => (
            <Link key={to} to={to} aria-current={isCurrent(to) ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link className="marketing-button header-contact mobile-contact" to="/#contact" onClick={() => setOpen(false)}>
            Contact Us
          </Link>
        </nav>
      </Drawer>
    </header>
  );
}
