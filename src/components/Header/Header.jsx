import logo from '@assets/cocktails-logo-neon-light.webp'
import { selectFavoritesCount } from '@redux/features/favoritesSlice'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { NavLink, useLocation } from 'react-router-dom'
import './Header.scss'

const navLinks = [
	{ to: '/', label: 'Home' },
	{ to: '/cocktails', label: 'Cocktails' },
	{ to: '/favorites', label: 'Favorites', showBadge: true },
	{ to: '/about', label: 'About' }
]

export default function Header() {
	const favoritesCount = useSelector(selectFavoritesCount)
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const location = useLocation()

	// Close menu on route change
	useEffect(() => {
		setIsMenuOpen(false)
	}, [location.pathname])

	// Prevent body scroll when menu is open
	useEffect(() => {
		if (isMenuOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [isMenuOpen])

	// Close menu on Escape key
	useEffect(() => {
		const handleEscape = e => {
			if (e.key === 'Escape' && isMenuOpen) {
				setIsMenuOpen(false)
			}
		}
		document.addEventListener('keydown', handleEscape)
		return () => document.removeEventListener('keydown', handleEscape)
	}, [isMenuOpen])

	const toggleMenu = () => setIsMenuOpen(prev => !prev)

	return (
		<header className="header">
			<nav className="header__nav">
				<NavLink to="/" className="header__logo">
					{/* Explicit width/height prevent layout shift (CLS) while the image loads */}
					<img src={logo} alt="Tales of Cocktails" width="110" height="101" />
				</NavLink>

				{/* <p> not <h1>: the brand name is visual chrome, not a page heading.
				    Each page provides its own <h1>. */}
				<p className="header__title" aria-hidden="true">
					Tales of Cocktails
				</p>

				{/* Desktop Navigation */}
				<ul className="header__links">
					{navLinks.map(({ to, label, showBadge }) => (
						<li key={to}>
							<NavLink
								to={to}
								className={({ isActive }) =>
									`header__link ${isActive ? 'header__link--active' : ''}`
								}
							>
								{label}
								{showBadge && favoritesCount > 0 && (
									<span className="header__badge">{favoritesCount}</span>
								)}
							</NavLink>
						</li>
					))}
				</ul>

				{/* Mobile Menu Button — aria-controls points to the mobile nav panel */}
				<button
					className={`header__menu-btn ${isMenuOpen ? 'header__menu-btn--open' : ''}`}
					onClick={toggleMenu}
					aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
					aria-expanded={isMenuOpen}
					aria-controls="mobile-nav"
				>
					<span className="header__menu-icon" />
				</button>
			</nav>

			{/* Mobile Navigation Overlay — decorative, not interactive via keyboard */}
			<div
				className={`header__overlay ${isMenuOpen ? 'header__overlay--open' : ''}`}
				onClick={() => setIsMenuOpen(false)}
				aria-hidden="true"
			/>

			{/* Mobile Navigation Menu */}
			<nav
				id="mobile-nav"
				className={`header__mobile-menu ${isMenuOpen ? 'header__mobile-menu--open' : ''}`}
				aria-label="Mobile navigation"
				aria-hidden={!isMenuOpen ? true : undefined}
			>
				<ul className="header__mobile-links">
					{navLinks.map(({ to, label, showBadge }) => (
						<li key={to}>
							<NavLink
								to={to}
								className={({ isActive }) =>
									`header__mobile-link ${isActive ? 'header__mobile-link--active' : ''}`
								}
							>
								{label}
								{showBadge && favoritesCount > 0 && (
									<span className="header__badge">{favoritesCount}</span>
								)}
							</NavLink>
						</li>
					))}
				</ul>
			</nav>
		</header>
	)
}
