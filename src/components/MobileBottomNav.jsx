import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, User } from 'lucide-react';

/**
 * MobileBottomNav
 * Fixed bottom navigation bar — visible only on mobile (≤ 768px via CSS).
 * Shows: Home · Track Complaints (FAB) · My Profile
 */
export default function MobileBottomNav() {
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      {/* Home */}
      <Link
        to="/"
        className={`mbn-item ${isActive('/') ? 'mbn-active' : ''}`}
        aria-label="Home"
      >
        <span className="mbn-icon-wrap">
          <Home size={22} strokeWidth={isActive('/') ? 2.5 : 1.8} />
          {isActive('/') && <span className="mbn-active-dot" />}
        </span>
        <span className="mbn-label">Home</span>
      </Link>

      {/* Track Complaints — centre floating bubble */}
      <Link
        to="/track"
        className={`mbn-item mbn-center-item ${isActive('/track') ? 'mbn-active' : ''}`}
        aria-label="Track Complaints"
      >
        <span className="mbn-center-bubble">
          <Search size={22} strokeWidth={2} />
        </span>
        <span className="mbn-label">Track</span>
      </Link>

      {/* My Profile */}
      <Link
        to="/profile"
        className={`mbn-item ${isActive('/profile') ? 'mbn-active' : ''}`}
        aria-label="My Profile"
      >
        <span className="mbn-icon-wrap">
          <User size={22} strokeWidth={isActive('/profile') ? 2.5 : 1.8} />
          {isActive('/profile') && <span className="mbn-active-dot" />}
        </span>
        <span className="mbn-label">Profile</span>
      </Link>
    </nav>
  );
}
