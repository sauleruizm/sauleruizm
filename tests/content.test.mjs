import test from 'node:test';
import assert from 'node:assert/strict';
import { siteContent } from '../src/content/site.ts';

const ES = siteContent.ES.products;
const EN = siteContent.EN.products;

test('E-001: título de la sección es "Mafi" en ES y EN', () => {
  assert.equal(ES.title, 'Mafi');
  assert.equal(EN.title, 'Mafi');
});

test('E-002: subtítulo de la sección en ES y EN', () => {
  assert.equal(ES.subtitle, 'Multi-Agent Financial Intelligence');
  assert.equal(EN.subtitle, 'Multi-Agent Financial Intelligence');
});

test('E-003: intro de la sección en ES y EN', () => {
  assert.equal(
    ES.intro,
    'Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido.',
  );
  assert.equal(
    EN.intro,
    'Document scanning and analysis plans for teams that need to move forward without the noise.',
  );
});

test('E-004: ningún ítem de products.items tiene la propiedad status', () => {
  for (const [lang, products] of [['ES', ES], ['EN', EN]]) {
    assert.equal(products.items.length, 3, `${lang} debe tener 3 planes`);
    for (const item of products.items) {
      assert.equal(
        Object.hasOwn(item, 'status'),
        false,
        `${lang}/${item.name} no debe declarar status`,
      );
    }
  }
});

test('E-005: precios en USD sin €, euro, /año ni /year', () => {
  const forbidden = /€|euro|\/año|\/year/i;
  for (const [lang, products] of [['ES', ES], ['EN', EN]]) {
    for (const item of products.items) {
      const texts = [item.price, item.description, ...item.features];
      for (const text of texts) {
        assert.doesNotMatch(text, forbidden, `${lang}/${item.name}: "${text}"`);
      }
      if (/\d/.test(item.price)) {
        assert.match(item.price, /USD/, `${lang}/${item.name} debe usar USD: "${item.price}"`);
      }
    }
  }
});

test('E-006: plan "Prueba inicial" / "Free trial"', () => {
  const es = ES.items[0];
  const en = EN.items[0];
  assert.equal(es.name, 'Prueba inicial');
  assert.equal(es.tagline, 'Hasta 25 lecturas');
  assert.equal(es.description, 'Conoce nuestro producto, orientado a contadores');
  assert.equal(es.price, '0 USD');
  assert.deepEqual(es.features, ['Un cliente', 'Una declaración', '25 documentos máximo']);
  assert.equal(Object.hasOwn(es, 'status'), false);

  assert.equal(en.name, 'Free trial');
  assert.equal(en.tagline, 'Up to 25 readings');
  assert.equal(en.description, 'Get to know our product, oriented to accountants');
  assert.equal(en.price, '0 USD');
  assert.deepEqual(en.features, ['One client', 'One statement', 'Maximum 25 documents']);
  assert.equal(Object.hasOwn(en, 'status'), false);

  const esText = JSON.stringify(es);
  const enText = JSON.stringify(en);
  assert.ok(!esText.includes('25 lecturas al año'));
  assert.ok(!enText.includes('25 readings per year'));
});

test('E-007: plan "Estándar" / "Standard"', () => {
  const es = ES.items[1];
  const en = EN.items[1];
  assert.equal(es.name, 'Estándar');
  assert.equal(es.tagline, 'Hasta 1K lecturas');
  assert.equal(es.description, 'Trabaja en equipo para organizar múltiples clientes');
  assert.equal(es.price, '100 USD');
  assert.deepEqual(es.features, ['Dos usuarios simultáneamente', 'Guarda los documentos']);
  assert.equal(Object.hasOwn(es, 'status'), false);

  assert.equal(en.name, 'Standard');
  assert.equal(en.tagline, 'Up to 1K readings');
  assert.equal(en.description, 'Work as a team to organize multiple clients');
  assert.equal(en.price, '100 USD');
  assert.deepEqual(en.features, ['Two simultaneous users', 'Save documents']);
  assert.equal(Object.hasOwn(en, 'status'), false);
});

test('E-008: plan "Empresarial" / "Business"', () => {
  const es = ES.items[2];
  const en = EN.items[2];
  assert.equal(es.name, 'Empresarial');
  assert.equal(es.tagline, '+ 10K lecturas');
  assert.equal(es.description, 'Aumente el equipo de trabajo, agrega conglomerados y múltiples clientes');
  assert.equal(es.price, 'Contactar');
  assert.deepEqual(es.features, [
    'Sin límite de usuarios',
    'Trabaja con múltiples empresas y conglomerados',
  ]);
  assert.equal(Object.hasOwn(es, 'status'), false);

  assert.equal(en.name, 'Business');
  assert.equal(en.tagline, '+ 10K readings');
  assert.equal(en.description, 'Grow the team, add conglomerates and multiple clients');
  assert.equal(en.price, 'Contact us');
  assert.deepEqual(en.features, [
    'Unlimited users',
    'Work with multiple companies and conglomerates',
  ]);
  assert.equal(Object.hasOwn(en, 'status'), false);
});

test('E-009: sincronización ES/EN de planes, claves y longitudes de features', () => {
  assert.equal(ES.items.length, 3);
  assert.equal(EN.items.length, 3);
  for (let i = 0; i < ES.items.length; i += 1) {
    const esKeys = Object.keys(ES.items[i]).sort();
    const enKeys = Object.keys(EN.items[i]).sort();
    assert.deepEqual(esKeys, enKeys, `claves distintas en el plan ${i}`);
    assert.deepEqual(esKeys, ['description', 'features', 'name', 'price', 'tagline']);
    assert.equal(
      ES.items[i].features.length,
      EN.items[i].features.length,
      `longitud de features distinta en el plan ${i}`,
    );
  }
});
