import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const productsSource = readFileSync(
  join(root, 'src/features/home/components/Products.tsx'),
  'utf8',
);
const siteSource = readFileSync(join(root, 'src/content/site.ts'), 'utf8');

test('E-004: Products.tsx no contiene styles.status, product.status, "Activo" ni "Active"', () => {
  assert.ok(!productsSource.includes('styles.status'), 'no debe usar styles.status');
  assert.ok(!productsSource.includes('product.status'), 'no debe usar product.status');
  assert.ok(!productsSource.includes('Activo'), 'no debe contener "Activo"');
  assert.ok(!productsSource.includes('Active'), 'no debe contener "Active"');
});

test('E-004: ProductItem en site.ts no declara status', () => {
  const match = siteSource.match(/export interface ProductItem \{[\s\S]*?\n\}/);
  assert.ok(match, 'debe existir la interfaz ProductItem');
  assert.ok(!/\bstatus\b/.test(match[0]), 'ProductItem no debe declarar status');
});

test('E-011: Products.tsx renderiza content.subtitle', () => {
  assert.ok(productsSource.includes('content.subtitle'), 'debe renderizar content.subtitle');
});
