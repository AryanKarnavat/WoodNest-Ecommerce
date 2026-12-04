import React from 'react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [category, setCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState('50000');
  const categories = ['All', ...new Set(products.map(product => product.category))];

  const filtered = useMemo(() => products.filter(product =>
    (category === 'All' || product.category === category) && product.price <= Number(maxPrice)
  ), [category, maxPrice]);

  const changeCategory = value => {
    setCategory(value);
    if (value === 'All') setSearchParams({});
    else setSearchParams({ category: value });
  };

  return (
    <main className="container page-section">
      <div className="page-intro"><p className="eyebrow">OUR PRODUCTS</p><h1>Browse our <em>products.</em></h1><p>Choose a category or price range to find products.</p></div>
      <div className="listing-layout">
        <aside className="filters">
          <h3><SlidersHorizontal size={17} /> Filters</h3>
          <label className="filter-label">Category</label>
          <div className="category-filters">{categories.map(item => <button key={item} className={category === item ? 'filter-option active' : 'filter-option'} onClick={() => changeCategory(item)}>{item}<span>{item === 'All' ? products.length : products.filter(p => p.category === item).length}</span></button>)}</div>
          <label className="filter-label" htmlFor="price-filter">Maximum price</label>
          <select id="price-filter" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}>
            <option value="5000">Up to ₹5,000</option>
            <option value="10000">Up to ₹10,000</option>
            <option value="20000">Up to ₹20,000</option>
            <option value="50000">All prices</option>
          </select>
          <button className="reset-filters" onClick={() => { setMaxPrice('50000'); changeCategory('All'); }}>Clear filters</button>
        </aside>
        <section className="listing-results">
          <div className="results-heading"><span>{filtered.length} products found</span><span>Sort: Featured</span></div>
          {filtered.length ? <div className="product-grid">{filtered.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>No products found</h2><p>Try another category or price range.</p><button className="btn btn-dark" onClick={() => { setMaxPrice('50000'); changeCategory('All'); }}>Show all products</button></div>}
        </section>
      </div>
    </main>
  );
}
