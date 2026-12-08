import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COUNTRY_PRICING_PROFILES,
  PORTFOLIO_PROJECTS,
  PRICING_CATEGORIES,
  ZEVAR_CONTACT,
} from '../data/zevarData';
import { buildEnquiryWhatsappMessage, buildWhatsappUrl, validateEnquiryForm } from './whatsapp';

test('buildWhatsappUrl encodes default and custom messages cleanly', () => {
  const defaultUrl = buildWhatsappUrl();
  assert.ok(defaultUrl.startsWith(`${ZEVAR_CONTACT.whatsappBaseUrl}?text=`));
  assert.ok(decodeURIComponent(defaultUrl).includes('Hello ZEVAR'));

  const customUrl = buildWhatsappUrl('Requesting quote from UAE');
  assert.ok(decodeURIComponent(customUrl).endsWith('Requesting quote from UAE'));
});

test('validateEnquiryForm enforces required name, valid phone length, and description', () => {
  assert.ok(
    validateEnquiryForm({
      name: '',
      phone: '+91 8281831885',
      service: 'Custom Website Development',
      description: 'Need a business website.',
    }),
  );

  assert.ok(
    validateEnquiryForm({
      name: 'Rohan',
      phone: '123',
      service: 'Custom Website Development',
      description: 'Need a business website.',
    }),
  );

  assert.ok(
    validateEnquiryForm({
      name: 'Rohan',
      phone: '+91 9876543210',
      service: 'Shopify Store Development',
      description: 'Hi',
    }),
  );

  assert.equal(
    validateEnquiryForm({
      name: 'Rohan Nair',
      phone: '+91 9876543210',
      service: 'Shopify Store Development',
      description: 'Looking to build a Shopify skincare storefront.',
    }),
    null,
  );
});

test('buildEnquiryWhatsappMessage formats clean multi-line enquiry summary', () => {
  const msg = buildEnquiryWhatsappMessage({
    name: 'Ameen',
    phone: '+91 9999988888',
    service: 'Website Redesign',
    description: 'Modernize our Calicut retail site.',
  });
  assert.ok(msg.includes('Name: Ameen'));
  assert.ok(msg.includes('Phone / WhatsApp: +91 9999988888'));
  assert.ok(msg.includes('Website Redesign'));
});

test('portfolio contains all 8 verified projects without Security Plus', () => {
  assert.equal(PORTFOLIO_PROJECTS.length, 8);
  const secPlus = PORTFOLIO_PROJECTS.find(
    (p) => p.id === 'securityplus' || p.name.toLowerCase().includes('security plus'),
  );
  assert.equal(secPlus, undefined);

  const aura = PORTFOLIO_PROJECTS.find((p) => p.id === 'auramedpharmacy');
  assert.ok(aura);
  assert.equal(aura.url, 'https://auramedpharmacy.com');
  assert.equal(aura.verifiedScreenshot, null);
});

test('pricing categories preserve exact INR packages and country profiles', () => {
  const byId = Object.fromEntries(PRICING_CATEGORIES.map((c) => [c.id, c]));
  assert.deepEqual(
    byId['custom-websites'].tiers.map((t) => t.priceInr),
    ['₹1,499', '₹2,799', '₹5,000'],
  );
  assert.deepEqual(
    byId['shopify-stores'].tiers.map((t) => t.priceInr),
    ['₹3,999', '₹5,999', '₹9,999'],
  );
  assert.deepEqual(
    byId['digital-marketing'].tiers.map((t) => t.priceInr),
    ['₹5,000/month', '₹12,000/month', '₹20,000/month'],
  );
  assert.deepEqual(
    COUNTRY_PRICING_PROFILES.map((c) => c.code),
    ['india', 'uae', 'uk', 'usa', 'australia'],
  );
});
