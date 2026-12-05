import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return <main className="container page-section"><div className="empty-state not-found"><p className="eyebrow">404 — PAGE NOT FOUND</p><h1>Page <em>not found.</em></h1><p>The page you are looking for does not exist. Please return to the home page.</p><Link to="/" className="btn btn-dark"><ArrowLeft size={17} /> Back to home</Link></div></main>;
}
