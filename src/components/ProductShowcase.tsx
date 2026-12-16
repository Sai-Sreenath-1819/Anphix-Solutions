import RestaurantMenuOutlinedIcon from "@mui/icons-material/RestaurantMenuOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { products, plannedProducts } from "../constants/marketingContent";
import SectionHeading from "./ui/SectionHeading";

const productIcons = [RestaurantMenuOutlinedIcon, EventAvailableOutlinedIcon] as const;

export default function ProductShowcase() {
  return (
    <section id="products" className="marketing-section marketing-section--tinted" aria-labelledby="products-heading">
      <div className="marketing-container">
        <SectionHeading id="products-heading" title="Digital products for everyday businesses" description="Explore working demonstrations designed to make business information easier to access and share." />
        <div className="product-grid">
          {products.map((product, index) => {
            const Icon = productIcons[index];
            return (
              <article className="product-card" key={product.id}>
                <div className="product-visual">
                  <div className="product-visual-icon" aria-hidden="true"><Icon /></div>
                  <span>{product.audience}</span>
                  <h3>{product.title}</h3>
                </div>
                <div className="product-body">
                  <span className="product-status">{product.status}</span>
                  <p>{product.description}</p>
                  <ul>{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <a className="marketing-button marketing-button--outline" href={product.url} target="_blank" rel="noopener noreferrer">
                    View Demo <ArrowOutwardIcon fontSize="small" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <div className="in-development">
          <h3>What's next</h3>
          <div className="planned-grid">
            {plannedProducts.map((product) => (
              <article key={product.title} className="planned-card">
                <span className="planned-status">{product.status}</span>
                <h4>{product.title}</h4>
                <p>{product.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
