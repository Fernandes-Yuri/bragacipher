import { PORTFOLIO_PRODUCTS, type AppStatus, type SoftwareProduct } from '../data/company';

export type PortfolioFilter = 'all' | AppStatus;

export function filterPortfolioProducts(
  products: SoftwareProduct[],
  filter: PortfolioFilter,
): SoftwareProduct[] {
  if (filter === 'all') {
    return products;
  }
  return products.filter((item) => item.status === filter);
}

export function countProductsByFilter(
  products: SoftwareProduct[],
): Record<PortfolioFilter, number> {
  let published = 0;
  let development = 0;

  for (const product of products) {
    if (product.status === 'published') {
      published += 1;
    } else if (product.status === 'development') {
      development += 1;
    }
  }

  return {
    all: products.length,
    published,
    development,
  };
}

export function findProductById(
  id: string | null,
  products: SoftwareProduct[] = PORTFOLIO_PRODUCTS,
): SoftwareProduct | null {
  if (!id) {
    return null;
  }
  return products.find((product) => product.id === id) ?? null;
}
