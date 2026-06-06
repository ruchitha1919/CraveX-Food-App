import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from './../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from './../context/StoreContext'

const Navbar = ({ setShowLogin }) => {

  const [menu, setMenu] = useState('home')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { getTotalCartAmount, token, setToken, searchQuery, setSearchQuery } = useContext(StoreContext)
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem("token")
    setToken("")
    navigate("/")
    setDrawerOpen(false)
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate('/menu')
    }
  }

  const handleLogoClick = () => {
    setMenu('home')
    setSearchQuery('')
    setDrawerOpen(false)
  }

  const handleDrawerNav = (menuName) => {
    setMenu(menuName)
    setDrawerOpen(false)
  }

  const cartCount = Object.values(
    useContext(StoreContext).cartItems || {}
  ).reduce((a, b) => a + b, 0)

  return (
    <>
      <div className='navbar'>
        {/* Logo */}
        <Link to='/' className='logo-text' onClick={handleLogoClick}>CraveX</Link>

        {/* Desktop nav links */}
        <ul className="navbar-menu">
          <Link to='/' onClick={() => { setMenu('home'); setSearchQuery('') }} className={menu === 'home' ? 'active' : ''}>Home</Link>
          <Link to='/menu' onClick={() => setMenu('menu')} className={menu === 'menu' ? 'active' : ''}>Menu</Link>
          <a href='#app-download' onClick={() => setMenu('mobile-app')} className={menu === 'mobile-app' ? 'active' : ''}>Mobile-app</a>
          <a href='#footer' onClick={() => setMenu('contact-us')} className={menu === 'contact-us' ? 'active' : ''}>Contact us</a>
        </ul>

        {/* Right side */}
        <div className="navbar-right">
          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="navbar-search-bar">
            <input
              type="text"
              placeholder="Search food..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <button type="submit" aria-label="Search">
              <img src={assets.search_icon} alt="search" />
            </button>
          </form>

          {/* Cart */}
          <div className="navbar-cart">
            <Link to='/cart' aria-label="Cart">
              <img src={assets.basket_icon} alt="cart" />
            </Link>
            {cartCount > 0 && <span className="cart-badge">{cartCount > 9 ? '9+' : cartCount}</span>}
          </div>

          {/* Sign in / Profile — desktop only */}
          <div className="navbar-auth desktop-only">
            {!token
              ? <button onClick={() => setShowLogin(true)}>Sign In</button>
              : <div className='navbar-profile'>
                  <img src={assets.profile_icon} alt="profile" />
                  <ul className="nav-profile-dropdown">
                    <li onClick={() => navigate('/myorders')}>
                      <img src={assets.bag_icon} alt="" /><p>Orders</p>
                    </li>
                    <hr />
                    <li onClick={logout}>
                      <img src={assets.logout_icon} alt="" /><p>Logout</p>
                    </li>
                  </ul>
                </div>
            }
          </div>

          {/* Hamburger — mobile only */}
          <button
            className="hamburger"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* ── MOBILE DRAWER ── */}
      {drawerOpen && (
        <div className="drawer-overlay" onClick={() => setDrawerOpen(false)} />
      )}

      <div className={`drawer${drawerOpen ? ' drawer--open' : ''}`}>
        {/* Drawer header */}
        <div className="drawer-header">
          <Link to='/' className='logo-text' onClick={handleLogoClick}>CraveX</Link>
          <button className="drawer-close" onClick={() => setDrawerOpen(false)} aria-label="Close menu">✕</button>
        </div>

        {/* Drawer search */}
        <form onSubmit={(e) => { handleSearchSubmit(e); setDrawerOpen(false) }} className="drawer-search">
          <input
            type="text"
            placeholder="Search for food..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <button type="submit" aria-label="Search">
            <img src={assets.search_icon} alt="search" />
          </button>
        </form>

        {/* Drawer nav links */}
        <nav className="drawer-nav">
          <Link to='/' onClick={() => handleDrawerNav('home')} className={menu === 'home' ? 'drawer-link active' : 'drawer-link'}>
            <span className="drawer-link-icon">🏠</span> Home
          </Link>
          <Link to='/menu' onClick={() => handleDrawerNav('menu')} className={menu === 'menu' ? 'drawer-link active' : 'drawer-link'}>
            <span className="drawer-link-icon">🍽️</span> Menu
          </Link>
          <a href='#app-download' onClick={() => handleDrawerNav('mobile-app')} className={menu === 'mobile-app' ? 'drawer-link active' : 'drawer-link'}>
            <span className="drawer-link-icon">📱</span> Mobile App
          </a>
          <a href='#footer' onClick={() => handleDrawerNav('contact-us')} className={menu === 'contact-us' ? 'drawer-link active' : 'drawer-link'}>
            <span className="drawer-link-icon">📞</span> Contact Us
          </a>
          <Link to='/cart' onClick={() => setDrawerOpen(false)} className="drawer-link">
            <span className="drawer-link-icon">🛒</span> Cart {cartCount > 0 && <span className="drawer-badge">{cartCount}</span>}
          </Link>
          {token && (
            <Link to='/myorders' onClick={() => setDrawerOpen(false)} className="drawer-link">
              <span className="drawer-link-icon">📦</span> My Orders
            </Link>
          )}
        </nav>

        {/* Drawer footer CTA */}
        <div className="drawer-footer">
          {!token
            ? <button className="drawer-signin-btn" onClick={() => { setShowLogin(true); setDrawerOpen(false) }}>
                Sign In
              </button>
            : <button className="drawer-logout-btn" onClick={logout}>
                Logout
              </button>
          }
        </div>
      </div>
    </>
  )
}

export default Navbar
