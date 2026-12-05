import test from 'node:test';
import assert from 'node:assert/strict';
import products from '../src/data/products.js';

test('product list should not be empty', () => {
    assert.ok(products.length > 0);
});

test('every product should have a unique ID', () => {
    const ids = products.map(product => product.id);
    const uniqueIds = new Set(ids);

    assert.equal(ids.length, uniqueIds.size);
});

test('every product should have a name and category', () => {
    products.forEach(product => {
        assert.ok(product.name);
        assert.ok(product.category);
    });
});

test('every product should have a positive price', () => {
    products.forEach(product => {
        assert.ok(product.price > 0);
    });
});