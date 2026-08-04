import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  FileText,
  Search,
  Headphones,
  Heart,
  BookOpen,
  Settings,
  LogOut,
  Moon,
  Sun,
  MoreVertical,
  Menu,
  X,
  User,
  Shield,
  ShieldCheck,
  Bell,
  Lock,
  Camera,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  AlertTriangle,
  Smartphone,
  Laptop,
  Check,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import '../styles/style.css';
import MobileBottomNav from '../components/MobileBottomNav';

export default function ProfilePage() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('hrat-theme') === 'dark';
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('personal'); // 'personal' | 'security' | 'notifications' | 'activity'
  const [toastMessage, setToastMessage] = useState('');

  // Load saved profile data or fall back to defaults
  const [profileData, setProfileData] = useState(() => {
    try {
      const saved = localStorage.getItem('hrat_user_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      fullName: 'Banks',
      email: 'banks@example.com',
      phone: '+234 803 123 4567',
      nin: 'NIN-94820194820',
      address: 'Plot 14, Ahmadu Bello Way, Maitama',
      state: 'Abuja (FCT)',
      country: 'Nigeria',
      emergencyName: 'Dr. Chidi Nnamdi',
      emergencyPhone: '+234 802 987 6543',
      bio: 'Human rights advocate and registered complainant with NHRC.'
    };
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    caseUpdates: true,
    investigatorMessages: true,
    hearingAlerts: true,
    smsAlerts: false,
    marketing: false
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('hrat-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('hrat-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);
  const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem('hrat_user_profile', JSON.stringify(profileData));
    } catch (err) {
      console.error(err);
    }
    setToastMessage('Profile information updated successfully!');
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    setToastMessage('Security password updated successfully!');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setToastMessage(''), 4000);
  };

  return (
    <div className="dashboard-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notification-banner animated-fade">
          <CheckCircle2 size={18} className="toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Mobile Top App Bar */}
      <header className="mobile-app-header">
        <Link to="/dashboard" className="logo-container">
          <img src="/hrat_nhrc_logo.png" alt="HRAT Logo" className="logo-icon" />
        </Link>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Overlay for Mobile */}
      {isMobileMenuOpen && (
        <div className="mobile-sidebar-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/dashboard" className="logo-container" title="HRAT Portal Home">
            <img
              src={isSidebarCollapsed ? "/hrat_collapsed_logo.png" : "/hrat_nhrc_logo.png"}
              alt="HRAT Logo"
              className={`logo-icon ${isSidebarCollapsed ? 'collapsed-logo' : ''}`}
            />
          </Link>
          
          {/* Top Nav Collapse Toggle Switch Icon */}
          <button
            type="button"
            className={`sidebar-collapse-toggle ${isSidebarCollapsed ? 'collapsed' : ''}`}
            onClick={toggleSidebar}
            title={isSidebarCollapsed ? "Expand Navigation" : "Collapse Navigation"}
            aria-label="Toggle navigation collapse"
          >
            {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Primary Navigation Section */}
        <nav className="nav-section">
          {/* 1. Home */}
          <Link to="/dashboard" className="nav-item" title="Home" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Home size={19} />
              <span>Home</span>
            </div>
          </Link>

          {/* 2. Track Complaints */}
          <Link to="/track" className="nav-item" title="Track Complaints" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Search size={19} />
              <span>Track Complaints</span>
            </div>
          </Link>

          {/* 3. My Profile */}
          <Link to="/profile" className="nav-item active" title="My Profile" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <User size={19} />
              <span>My Profile</span>
            </div>
            <span className="dot"></span>
          </Link>

          <div className="sidebar-divider"></div>

          {/* Individual Nav Items */}
          <Link to="/contact" className="nav-item" title="Contact Support" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Headphones size={19} />
              <span>Contact Support</span>
            </div>
          </Link>

          <Link to="/donation" className="nav-item" title="Make a Donation" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Heart size={19} />
              <span>Make a Donation</span>
            </div>
          </Link>

          <a
            href="https://www.nigeriarights.gov.ng/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
            title="Learn about your rights"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="nav-item-content">
              <BookOpen size={19} />
              <span>Learn about your rights</span>
            </div>
          </a>
        </nav>

        {/* Sidebar Footer / User Profile */}
        <div className="sidebar-footer">
          <div className={`profile-menu ${showProfileMenu ? 'show' : ''}`}>
            <Link to="/profile" className="profile-menu-item" onClick={() => setIsMobileMenuOpen(false)}>
              <User size={16} />
              My Profile & Settings
            </Link>
            <div className="profile-menu-item" onClick={toggleTheme}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </div>
            <div className="sidebar-divider" style={{ margin: '4px 0' }}></div>
            <Link to="/login" className="profile-menu-item" style={{ color: '#EF4444' }} onClick={() => setIsMobileMenuOpen(false)}>
              <LogOut size={16} />
              Sign Out
            </Link>
          </div>

          <div className="profile-card" onClick={() => setShowProfileMenu(!showProfileMenu)} title="User Profile">
            <div className="avatar-container">
              <img src="/alicia.png" alt="Banks" className="profile-avatar" />
              <span className="status-indicator"></span>
            </div>
            <div className="profile-info">
              <span className="profile-name">{profileData.fullName}</span>
              <span className="profile-email">{profileData.email}</span>
            </div>
          </div>

          <button
            type="button"
            className="settings-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            aria-label="User Options"
          >
            <MoreVertical size={20} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <header className="content-header">
          <div className="header-title-area">
            <h1>Profile Settings</h1>
            <p>Manage your identity, security preferences, and notification channels.</p>
          </div>
        </header>

        {/* User Profile Hero Card */}
        <div className="profile-hero-card">
          <div className="profile-hero-content">
            <div className="profile-avatar-large-container">
              <img src="/alicia.png" alt="Banks" className="profile-avatar-large" />
              <button type="button" className="avatar-edit-badge" title="Upload new photo">
                <Camera size={14} />
              </button>
            </div>

            <div className="profile-hero-details">
              <div className="profile-name-row">
                <h2>{profileData.fullName}</h2>
                <span className="verified-badge">
                  <ShieldCheck size={14} />
                  <span>Verified Citizen</span>
                </span>
              </div>

              <div className="profile-hero-meta">
                <span><Mail size={14} /> {profileData.email}</span>
                <span><Phone size={14} /> {profileData.phone}</span>
                <span><MapPin size={14} /> {profileData.state}, {profileData.country}</span>
              </div>
            </div>
          </div>

          <div className="profile-stats-grid">
            <div className="stat-box">
              <span className="stat-value">10</span>
              <span className="stat-label">Total Filed</span>
            </div>
            <div className="stat-box active">
              <span className="stat-value green">5</span>
              <span className="stat-label">Active Cases</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">5</span>
              <span className="stat-label">Resolved</span>
            </div>
          </div>
        </div>

        {/* Profile Tabs Navigation - Uniform System Pill Tabs */}
        <div className="profile-tabs-pill">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
          >
            <User size={16} />
            <span>Personal Info</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Lock size={16} />
            <span>Security & Auth</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={16} />
            <span>Notifications</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
            onClick={() => setActiveTab('activity')}
          >
            <Shield size={16} />
            <span>Activity Audit Log</span>
          </button>
        </div>

        {/* TAB 1: Personal Information */}
        {activeTab === 'personal' && (
          <form className="profile-section-card animated-fade" onSubmit={handleSaveProfile}>
            <div className="card-section-header">
              <h3>Personal Information</h3>
              <p>Update your personal identity details for verified complaint filings.</p>
            </div>

            <div className="profile-form-grid">
              <div className="form-group">
                <label>Full Legal Name</label>
                <input
                  type="text"
                  value={profileData.fullName}
                  onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>National ID Number (NIN / Voter ID)</label>
                <input
                  type="text"
                  value={profileData.nin}
                  onChange={(e) => setProfileData({ ...profileData, nin: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                />
              </div>

              <div className="form-group full-width">
                <label>Residential Address</label>
                <input
                  type="text"
                  value={profileData.address}
                  onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>State of Residence</label>
                <select
                  value={profileData.state}
                  onChange={(e) => setProfileData({ ...profileData, state: e.target.value })}
                >
                  <option value="Abuja (FCT)">Abuja (FCT)</option>
                  <option value="Lagos">Lagos</option>
                  <option value="Rivers">Rivers</option>
                  <option value="Kano">Kano</option>
                  <option value="Enugu">Enugu</option>
                  <option value="Oyo">Oyo</option>
                </select>
              </div>

              <div className="form-group">
                <label>Country</label>
                <input type="text" value={profileData.country} readOnly />
              </div>

              <div className="form-group">
                <label>Emergency Contact Person</label>
                <input
                  type="text"
                  value={profileData.emergencyName}
                  onChange={(e) => setProfileData({ ...profileData, emergencyName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Emergency Phone Number</label>
                <input
                  type="text"
                  value={profileData.emergencyPhone}
                  onChange={(e) => setProfileData({ ...profileData, emergencyPhone: e.target.value })}
                />
              </div>
            </div>

            <div className="card-footer-actions">
              <button type="submit" className="btn-primary">
                <Check size={16} />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: Security & Auth */}
        {activeTab === 'security' && (
          <div className="profile-section-card animated-fade">
            <div className="card-section-header">
              <h3>Security & Password Settings</h3>
              <p>Keep your account secure with strong authentication controls.</p>
            </div>

            <form onSubmit={handlePasswordChange} className="security-form-container">
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: 'fit-content', marginTop: 10 }}>
                <Lock size={15} />
                <span>Update Password</span>
              </button>
            </form>

            <hr className="section-divider" />

            <div className="security-sessions-section">
              <h4 className="sub-heading">Active Logged-in Devices</h4>

              <div className="device-session-row">
                <div className="device-icon-box">
                  <Laptop size={20} />
                </div>
                <div className="device-info">
                  <span className="device-name">macOS Chrome Browser (Current Device)</span>
                  <span className="device-meta">Abuja, Nigeria • Active Now</span>
                </div>
                <span className="session-status-badge">Current</span>
              </div>

              <div className="device-session-row">
                <div className="device-icon-box">
                  <Smartphone size={20} />
                </div>
                <div className="device-info">
                  <span className="device-name">iPhone 14 Pro Safari</span>
                  <span className="device-meta">Lagos, Nigeria • 2 hours ago</span>
                </div>
                <button type="button" className="btn-link-danger">Revoke</button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Notification Preferences */}
        {activeTab === 'notifications' && (
          <div className="profile-section-card animated-fade">
            <div className="card-section-header">
              <h3>Notification Channels & Alerts</h3>
              <p>Control how and when you receive case updates from NHRC investigators.</p>
            </div>

            <div className="notifications-toggle-list">
              <div className="toggle-item-row">
                <div className="toggle-info">
                  <span className="toggle-title">Case Progress Updates</span>
                  <span className="toggle-desc">Receive real-time alerts when your case advances across investigation stages.</span>
                </div>
                <button
                  type="button"
                  className={`toggle-switch-btn ${notifications.caseUpdates ? 'active' : ''}`}
                  onClick={() => setNotifications({ ...notifications, caseUpdates: !notifications.caseUpdates })}
                >
                  <div className="switch-dot"></div>
                </button>
              </div>

              <div className="toggle-item-row">
                <div className="toggle-info">
                  <span className="toggle-title">Investigator Direct Messages</span>
                  <span className="toggle-desc">Get notified when assigned lead officers post progress notes or document requests.</span>
                </div>
                <button
                  type="button"
                  className={`toggle-switch-btn ${notifications.investigatorMessages ? 'active' : ''}`}
                  onClick={() => setNotifications({ ...notifications, investigatorMessages: !notifications.investigatorMessages })}
                >
                  <div className="switch-dot"></div>
                </button>
              </div>

              <div className="toggle-item-row">
                <div className="toggle-info">
                  <span className="toggle-title">SMS Emergency Alerts</span>
                  <span className="toggle-desc">Receive critical SMS notices for hearing schedules or urgent action notices.</span>
                </div>
                <button
                  type="button"
                  className={`toggle-switch-btn ${notifications.smsAlerts ? 'active' : ''}`}
                  onClick={() => setNotifications({ ...notifications, smsAlerts: !notifications.smsAlerts })}
                >
                  <div className="switch-dot"></div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Activity Audit Log */}
        {activeTab === 'activity' && (
          <div className="profile-section-card animated-fade">
            <div className="card-section-header">
              <h3>Security & Activity Log</h3>
              <p>Audit history of account actions, logins, and complaint filings.</p>
            </div>

            <div className="activity-audit-list">
              <div className="audit-item">
                <div className="audit-dot"></div>
                <div className="audit-content">
                  <span className="audit-action">Filed New Complaint #HR-2026-8942</span>
                  <span className="audit-time">Jul 24, 2026 • 09:15 AM via AI Voice Portal</span>
                </div>
              </div>

              <div className="audit-item">
                <div className="audit-dot"></div>
                <div className="audit-content">
                  <span className="audit-action">Successful Login from macOS Chrome</span>
                  <span className="audit-time">Jul 22, 2026 • 14:32 PM (IP 102.89.23.11)</span>
                </div>
              </div>

              <div className="audit-item">
                <div className="audit-dot"></div>
                <div className="audit-content">
                  <span className="audit-action">National Identity NIN Verified</span>
                  <span className="audit-time">Jul 10, 2026 • NHRC Citizen Verification Portal</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      {/* ── MOBILE BOTTOM NAV BAR ── */}
      <MobileBottomNav />
    </div>
  );
}
