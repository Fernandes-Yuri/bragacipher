import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PRODUCTS } from '../data/company';
import {
  countProductsByFilter,
  filterPortfolioProducts,
  findProductById,
} from './portfolio';

test('filterPortfolioProducts returns all products for "all" filter', () => {
  const result = filterPortfolioProducts(PORTFOLIO_PRODUCTS, 'all');
  assert.equal(result.length, PORTFOLIO_PRODUCTS.length);
});

test('filterPortfolioProducts filters published and development products accurately', () => {
  const published = filterPortfolioProducts(PORTFOLIO_PRODUCTS, 'published');
  const development = filterPortfolioProducts(PORTFOLIO_PRODUCTS, 'development');

  assert.equal(published.length, 1);
  assert.ok(published.every((item) => item.status === 'published'));

  assert.equal(development.length, 2);
  assert.ok(development.every((item) => item.status === 'development'));
});

test('countProductsByFilter calculates accurate counts', () => {
  const counts = countProductsByFilter(PORTFOLIO_PRODUCTS);
  assert.deepEqual(counts, {
    all: 3,
    published: 1,
    development: 2,
  });
});

test('findProductById locates Cido with official web and GitHub URLs', () => {
  const cido = findProductById('cido');
  assert.ok(cido);
  assert.equal(cido.websiteUrl, 'https://cido.web.app');
  assert.equal(cido.repoUrl, 'https://github.com/Fernandes-Yuri/cido');
  assert.equal(cido.status, 'development');

  assert.equal(findProductById('nonexistent'), null);
  assert.equal(findProductById(null), null);
});
