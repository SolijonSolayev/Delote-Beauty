import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import MastersPage from './pages/MastersPage'
import CosmeticsPage from './pages/CosmeticsPage'
import PromotionsPage from './pages/PromotionsPage'
import ReviewsPage from './pages/ReviewsPage'
import './styles/site.css'

export default function App() {
	return (
		<div className="site-root">
			<Header />
			<main>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/masters" element={<MastersPage />} />
					<Route path="/cosmetics" element={<CosmeticsPage />} />
					<Route path="/promotions" element={<PromotionsPage />} />
					<Route path="/reviews" element={<ReviewsPage />} />
					<Route path="/products" element={<ProductsPage />} />
					<Route path="/about" element={<AboutPage />} />
					<Route path="/contact" element={<ContactPage />} />
				</Routes>
			</main>
			<Footer />
		</div>
	)
}
