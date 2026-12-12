import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRODUCT_CATEGORIES,
  STORE_INFO,
  buildGoogleMapsUrl,
  buildWhatsAppUrl,
  filterProductCategories,
  validateContactForm,
} from './petShop';

test('filterProductCategories returns all 5 categories for "all"', () => {
  const result = filterProductCategories(PRODUCT_CATEGORIES, 'all');
  assert.equal(result.length, 5);
});

test('filterProductCategories narrows results accurately by group', () => {
  const nutrition = filterProductCategories(PRODUCT_CATEGORIES, 'nutrition');
  assert.equal(nutrition.length, 2);
  assert.deepEqual(
    nutrition.map((item) => item.id),
    ['racoes', 'petiscos']
  );

  const care = filterProductCategories(PRODUCT_CATEGORIES, 'care');
  assert.equal(care.length, 2);
  assert.deepEqual(
    care.map((item) => item.id),
    ['brinquedos', 'higiene']
  );
});

test('buildWhatsAppUrl encodes Portuguese messages cleanly for store number', () => {
  const defaultUrl = buildWhatsAppUrl();
  assert.match(defaultUrl, /^https:\/\/wa\.me\/557798531422\?text=/);
  assert.ok(decodeURIComponent(defaultUrl).includes("Duca Pet's"));

  const specificUrl = buildWhatsAppUrl('Rações e alimentação', 'Cachorro');
  const decoded = decodeURIComponent(specificUrl);
  assert.ok(decoded.includes('Rações e alimentação'));
  assert.ok(decoded.includes('Cachorro'));
});

test('buildGoogleMapsUrl encodes Barreiras address properly', () => {
  const url = buildGoogleMapsUrl(STORE_INFO.fullAddress);
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(decodeURIComponent(url).includes('Avenida Castelo Branco, 939'));
  assert.ok(decodeURIComponent(url).includes('Barreiras'));
});

test('validateContactForm rejects empty or too-short inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({ tutorName: 'A', petType: 'Cão', message: 'oi' });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.tutorName);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    tutorName: 'Mariana',
    petType: 'Gato',
    message: 'Gostaria de saber sobre rações para gatos adultos.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
