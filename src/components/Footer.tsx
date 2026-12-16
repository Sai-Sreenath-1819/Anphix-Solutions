import { Link } from "react-router-dom";
import Logo from "../assets/Anphix_Logo_Web.webp";
import { COMPANY_INFO } from "../constants/companyInfo";
import { SOCIAL_LINKS, ICON_MAP } from "../constants/socialLinks";
import { marketingNavigation } from "../constants/marketingContent";

export default function Footer() {
  return (
    <footer className="anphix-footer">
      <div className="marketing-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand-lockup" to="/" aria-label="Anphix Solutions home">
              <img src={Logo} alt="" width={54} height={50} />
              <span className="brand-name">Anphix <span>Solutions</span></span>
            </Link>
            <p>Connecting talent, technology and learning to help people and businesses move forward.</p>
            <div className="footer-social">
              {SOCIAL_LINKS.map((social) => {
                const Icon = ICON_MAP[social.icon];
                return <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label + " (opens in a new tab)"}><Icon fontSize="small" /></a>;
              })}
            </div>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>{marketingNavigation.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Our solutions</h2>
            <ul>
              <li><Link to="/#services">Workforce Solutions</Link></li>
              <li><Link to="/#services">Technology Solutions</Link></li>
              <li><Link to="/anphix-learn">Training & Career Skills</Link></li>
              <li><Link to="/#products">Digital Products</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="footer-contact">
              <li>{COMPANY_INFO.address}</li>
              <li><a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}>{COMPANY_INFO.phone}</a></li>
              <li><a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></li>
              <li><Link to="/#contact">Send an enquiry</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Anphix Solutions. All rights reserved.</div>
      </div>
    </footer>
  );
}
