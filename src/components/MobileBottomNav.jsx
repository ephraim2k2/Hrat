import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Headphones, Heart, User } from 'lucide-react';

/**
 * MobileBottomNav
 * Fixed bottom navigation bar — visible only on mobile (≤ 768px via CSS).
 * Shows: Home · Track · Contact · Donate · Profile
 */
export default function MobileBottomNav() {
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path) => {
    if (path === '/dashboard') return pathname === '/dashboard' || pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      {/* Home */}
      <Link
        to="/dashboard"
        className={`mbn-item ${isActive('/dashboard') ? 'mbn-active' : ''}`}
        aria-label="Home"
      >
        <span className="mbn-icon-wrap">
          <Home size={20} strokeWidth={isActive('/dashboard') ? 2.5 : 1.8} />
          {isActive('/dashboard') && <span className="mbn-active-dot" />}
        </span>
        <span className="mbn-label">Home</span>
      </Link>

      {/* Track */}
      <Link
        to="/track"
        className={`mbn-item ${isActive('/track') ? 'mbn-active' : ''}`}
        aria-label="Track Complaints"
      >
        <span className="mbn-icon-wrap">
          <Search size={20} strokeWidth={isActive('/track') ? 2.5 : 1.8} />
          {isActive('/track') && <span className="mbn-active-dot" />}
        </span>
        <span className="mbn-label">Track</span>
      </Link>

      {/* Contact Support */}
      <Link
        to="/contact"
        className={`mbn-item ${isActive('/contact') ? 'mbn-active' : ''}`}
        aria-label="Contact Support"
      >
        <span className="mbn-icon-wrap">
          <Headphones size={20} strokeWidth={isActive('/contact') ? 2.5 : 1.8} />
          {isActive('/contact') && <span className="mbn-active-dot" />}
        </span>
        <span className="mbn-label">Contact</span>
      </Link>

      {/* Donate */}
      <Link
        to="/donation"
        className={`mbn-item ${isActive('/donation') ? 'mbn-active' : ''}`}
        aria-label="Make a Donation"
      >
        <span className="mbn-icon-wrap">
          <Heart size={20} strokeWidth={isActive('/donation') ? 2.5 : 1.8} />
          {isActive('/donation') && <span className="mbn-active-dot" />}
        </span>
        <span className="mbn-label">Donate</span>
      </Link>

      {/* Profile */}
      <Link
        to="/profile"
        className={`mbn-item ${isActive('/profile') ? 'mbn-active' : ''}`}
        aria-label="My Profile"
      >
        <span className="mbn-icon-wrap">
          <User size={20} strokeWidth={isActive('/profile') ? 2.5 : 1.8} />
          {isActive('/profile') && <span className="mbn-active-dot" />}
        </span>
        <span className="mbn-label">Profile</span>
      </Link>
    </nav>
  );
}
