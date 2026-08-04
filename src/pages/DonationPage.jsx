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
  CreditCard,
  Gift,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lock
} from 'lucide-react';
import '../styles/style.css';
import MobileBottomNav from '../components/MobileBottomNav';

export default function DonationPage() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('hrat-theme') === 'dark';
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [donationType, setDonationType] = useState('one-time'); // 'one-time' or 'monthly'
  const [amount, setAmount] = useState('5000');
  const [customAmount, setCustomAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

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

  const handleAmountClick = (val) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setAmount('custom');
  };

  const handleDonate = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }, 2000);
  };

  return (
    <div className={`dashboard-container ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* ─── SIDEBAR NAVIGATION (Desktop) ─── */}
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <Link to="/dashboard" className="logo-container" title="HRAT Portal Home">
            <img
              src={isSidebarCollapsed ? "/hrat_collapsed_logo.png" : "/hrat_nhrc_logo.png"}
              alt="HRAT Logo"
              className={`logo-icon ${isSidebarCollapsed ? 'collapsed-logo' : ''}`}
            />
          </Link>
          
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

        <nav className="nav-section">
          <Link to="/dashboard" className="nav-item" title="Home" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Home size={19} />
              <span>Home</span>
            </div>
          </Link>

          <Link to="/track" className="nav-item" title="Track Complaints" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Search size={19} />
              <span>Track Complaints</span>
            </div>
          </Link>

          <Link to="/profile" className="nav-item" title="My Profile" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <User size={19} />
              <span>My Profile</span>
            </div>
          </Link>

          <div className="sidebar-divider"></div>

          <Link to="/contact" className="nav-item" title="Contact Support" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Headphones size={19} />
              <span>Contact Support</span>
            </div>
          </Link>

          <Link to="/donation" className="nav-item active" title="Make a Donation" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Heart size={19} />
              <span>Make a Donation</span>
            </div>
            <span className="dot"></span>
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
              <span className="profile-name">Banks</span>
              <span className="profile-email">banks@example.com</span>
            </div>
            <MoreVertical size={16} className="profile-more-icon" />
          </div>
        </div>
      </aside>



      {/* ─── MAIN CONTENT ─── */}
      <main className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        
        {/* Dynamic Gradient Background Area */}
        <div style={{ position: 'relative', width: '100%', minHeight: '100%', background: 'var(--bg-color)' }}>
          
          {/* Subtle background glow */}
          <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(60px)', borderRadius: '50%', zIndex: 0, pointerEvents: 'none' }}></div>
          <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(80px)', borderRadius: '50%', zIndex: 0, pointerEvents: 'none' }}></div>
          
          <div className="content-wrapper" style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', width: '100%', paddingBottom: 120, display: 'flex', flexDirection: 'column', gap: 32 }}>
            
            {/* Header */}
            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 8 }}>Make an Impact</h1>
                <p style={{ fontSize: 16, color: 'var(--text-secondary)' }}>Securely contribute to the Human Rights support fund.</p>
              </div>
            </header>

            {/* Two Column Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32, alignItems: 'flex-start' }}>
              
              {/* Left Column: Impact Info */}
              <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: 24, padding: 40, backdropFilter: 'blur(10px)' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', color: '#FFF', marginBottom: 24, boxShadow: '0 8px 16px rgba(16,185,129,0.2)' }}>
                  <Heart size={28} strokeWidth={2.5} />
                </div>
                <h2 style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 16, letterSpacing: '-0.01em', lineHeight: 1.2 }}>Your Support Protects the Vulnerable.</h2>
                <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 32 }}>
                  Every donation directly empowers our legal teams, funds safe shelters, and provides critical resources for victims of human rights abuses.
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    "Fund direct legal representation",
                    "Provide emergency medical support",
                    "Maintain secure communication channels"
                  ].map((text, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', color: '#10B981' }}>
                        <CheckCircle2 size={14} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: 24, padding: 32, boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                
                {showSuccess ? (
                  <div className="animated-fade" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '40px 20px' }}>
                    <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                      <CheckCircle2 size={40} color="#10B981" />
                    </div>
                    <h3 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Thank You!</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Your generous donation was processed successfully. A receipt has been sent to your email address.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleDonate} style={{ display: 'flex', flexDirection: 'column', gap: 28 }} className="animated-fade">
                    
                    {/* Donation Segment */}
                    <div style={{ display: 'flex', padding: 6, background: 'var(--bg-color)', borderRadius: 16, border: '1px solid var(--border-color)' }}>
                      <button
                        type="button"
                        onClick={() => setDonationType('one-time')}
                        style={{ flex: 1, padding: '14px 0', borderRadius: 12, fontWeight: 700, fontSize: 15, border: 'none', background: donationType === 'one-time' ? '#10B981' : 'transparent', color: donationType === 'one-time' ? '#FFF' : 'var(--text-secondary)', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', boxShadow: donationType === 'one-time' ? '0 4px 12px rgba(16,185,129,0.3)' : 'none' }}
                      >
                        Give Once
                      </button>
                      <button
                        type="button"
                        onClick={() => setDonationType('monthly')}
                        style={{ flex: 1, padding: '14px 0', borderRadius: 12, fontWeight: 700, fontSize: 15, border: 'none', background: donationType === 'monthly' ? '#10B981' : 'transparent', color: donationType === 'monthly' ? '#FFF' : 'var(--text-secondary)', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', boxShadow: donationType === 'monthly' ? '0 4px 12px rgba(16,185,129,0.3)' : 'none' }}
                      >
                        Monthly
                      </button>
                    </div>

                    {/* Amount Grid */}
                    <div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
                        {['2500', '5000', '10000'].map(val => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAmountClick(val)}
                            style={{
                              padding: '16px 0',
                              borderRadius: 14,
                              border: `2px solid ${amount === val ? '#10B981' : 'var(--border-color)'}`,
                              background: amount === val ? 'rgba(16, 185, 129, 0.08)' : 'var(--bg-color)',
                              color: amount === val ? '#10B981' : 'var(--text-primary)',
                              fontWeight: 700,
                              fontSize: 16,
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                              boxShadow: amount === val ? '0 4px 12px rgba(16,185,129,0.1)' : 'none'
                            }}
                          >
                            ₦{parseInt(val).toLocaleString()}
                          </button>
                        ))}
                      </div>

                      <div className="input-with-icon-left">
                        <span className="input-left-icon" style={{ fontWeight: 600, color: amount === 'custom' ? '#10B981' : 'var(--text-muted)' }}>₦</span>
                        <input
                          type="number"
                          placeholder="Custom Amount"
                          value={customAmount}
                          onChange={handleCustomAmountChange}
                          style={{ 
                            width: '100%',
                            borderRadius: 14, 
                            padding: '16px 16px 16px 44px',
                            border: amount === 'custom' ? '2px solid #10B981' : '1px solid var(--border-color)',
                            background: amount === 'custom' ? 'rgba(16, 185, 129, 0.04)' : 'var(--bg-color)',
                            color: 'var(--text-primary)',
                            fontSize: 16,
                            fontWeight: 600,
                            transition: 'all 0.2s',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ height: 1, background: 'var(--border-color)' }}></div>

                    {/* Card Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      <div className="input-with-icon-left">
                        <User className="input-left-icon" size={18} style={{ color: 'var(--text-muted)' }} />
                        <input type="text" defaultValue="Banks" required placeholder="Name on Card" style={{ width: '100%', borderRadius: 14, padding: '16px 16px 16px 44px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 15 }} />
                      </div>
                      
                      <div className="input-with-icon-left">
                        <CreditCard className="input-left-icon" size={18} style={{ color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Card Number (0000 0000 0000 0000)" required style={{ width: '100%', borderRadius: 14, padding: '16px 16px 16px 44px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 15 }} />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <input type="text" placeholder="MM/YY" required style={{ width: '100%', borderRadius: 14, padding: '16px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 15 }} />
                        <input type="text" placeholder="CVV" required style={{ width: '100%', borderRadius: 14, padding: '16px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 15 }} />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isProcessing}
                      style={{
                        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 14,
                        padding: '18px',
                        fontSize: 16,
                        fontWeight: 700,
                        cursor: isProcessing ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 10,
                        opacity: isProcessing ? 0.9 : 1,
                        boxShadow: '0 8px 24px rgba(16,185,129,0.3)',
                        transition: 'transform 0.2s, box-shadow 0.2s'
                      }}
                      onMouseOver={(e) => {
                        if(!isProcessing) {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 12px 28px rgba(16,185,129,0.4)';
                        }
                      }}
                      onMouseOut={(e) => {
                        if(!isProcessing) {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 8px 24px rgba(16,185,129,0.3)';
                        }
                      }}
                    >
                      {isProcessing ? 'Processing...' : (
                        <>
                          <Gift size={20} />
                          Donate ₦{amount === 'custom' ? (customAmount || '0') : parseInt(amount).toLocaleString()}
                        </>
                      )}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: 'var(--text-muted)', fontSize: 12 }}>
                      <Lock size={12} />
                      <span>Secured by 256-bit SSL encryption.</span>
                    </div>

                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ─── MOBILE BOTTOM NAV ─── */}
      <MobileBottomNav />
    </div>
  );
}
