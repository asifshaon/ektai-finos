import { Desktop } from "./components/os/desktop";
import { MissingApp, ProductPage } from "./components/product/product-page";
import { getProduct } from "./lib/finos-catalog";

function pathOf() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const match = path.match(/^\/apps\/([^/]+)$/);
  if (match) return { kind: "app" as const, slug: decodeURIComponent(match[1]) };
  if (path === "/") return { kind: "home" as const };
  return { kind: "missing" as const };
}

export function App() {
  const path = pathOf();
  if (path.kind === "home") return <Desktop />;
  if (path.kind === "app") {
    const product = getProduct(path.slug);
    return product ? <ProductPage product={product} /> : <MissingApp />;
  }
  return <MissingApp />;
}
