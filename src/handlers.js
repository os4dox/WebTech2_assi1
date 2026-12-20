const crypto = require('crypto');
const { STUDENT } = require('./config');
const { readAll, writeAll, withLock } = require('./storage');
const { validateProduct } = require('./validate');
const { HttpError, sendJson, sendNoContent, parseBody } = require('./utils');
const ENDPOINTS = [
  'GET /',
  'GET /api/products',
  'GET /api/products/:id',
  'POST /api/products',
  'PUT /api/products/:id',
  'PATCH /api/products/:id',
  'DELETE /api/products/:id',
];
function findIndexOrFail(products, id) {
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) throw new HttpError(404, 'Product not found');
  return index;
}
async function readValidProduct(req, options) {
  const { values, errors } = validateProduct(await parseBody(req), options);
  if (errors.length > 0) throw new HttpError(400, 'Validation failed', errors);
  return values;
}
async function getInfo(req, res) {
  sendJson(res, 200, { data: { ...STUDENT, resource: 'products', endpoints: ENDPOINTS } });
}
async function listProducts(req, res, { query }) {
  let products = await withLock(readAll);
  const category = query.get('category');
  if (category !== null) {
    products = products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase(),
    );
  }
  sendJson(res, 200, { count: products.length, data: products });
}
async function getProduct(req, res, { id }) {
  const products = await withLock(readAll);
  sendJson(res, 200, { data: products[findIndexOrFail(products, id)] });
}
async function createProduct(req, res) {
  const values = await readValidProduct(req);
  const now = new Date().toISOString();
  const product = { id: crypto.randomUUID(), ...values, createdAt: now, updatedAt: now };
  await withLock(async () => {
    const products = await readAll();
    products.push(product);
    await writeAll(products);
  });
  sendJson(res, 201, { data: product }, { Location: `/api/products/${product.id}` });
}
async function updateProduct(req, res, id, { partial }) {
  findIndexOrFail(await withLock(readAll), id);
  const values = await readValidProduct(req, { partial });
  const updated = await withLock(async () => {
    const products = await readAll();
    const index = findIndexOrFail(products, id);
    const { createdAt } = products[index];
    const base = partial ? products[index] : {};
    products[index] = { ...base, id, ...values, createdAt, updatedAt: new Date().toISOString() };
    await writeAll(products);
    return products[index];
  });
  sendJson(res, 200, { data: updated });
}
async function replaceProduct(req, res, { id }) {
  await updateProduct(req, res, id, { partial: false });
}
async function patchProduct(req, res, { id }) {
  await updateProduct(req, res, id, { partial: true });
}
async function deleteProduct(req, res, { id }) {
  await withLock(async () => {
    const products = await readAll();
    products.splice(findIndexOrFail(products, id), 1);
    await writeAll(products);
  });
  sendNoContent(res);
}
module.exports = {
  getInfo,
  listProducts,
  getProduct,
  createProduct,
  replaceProduct,
  patchProduct,
  deleteProduct,
};
