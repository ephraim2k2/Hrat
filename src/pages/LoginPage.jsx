import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import ShowcaseGrid from '../components/ShowcaseGrid';
import '../styles/login.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  // Mobile Bottom Sheet Glider state
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
  const [sheetView, setSheetView] = useState('options'); // 'options' | 'login'

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 600);
  };

  const handleGoogleSignIn = () => {
    setGoogleSubmitting(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 600);
  };

  return (
    <div className="login-page-wrapper">
      {/* ─── MOBILE HERO SCREEN (≤ 768px) ─── */}
      <div className="mobile-login-hero">
        <div className="mobile-hero-bg">
          <img src="/do_not_silence_me.jpg" alt="Do Not Silence Me" />
          <div className="mobile-hero-overlay" />
        </div>

        <div className="mobile-hero-content">
          <div className="mobile-logo-circle">
            <img src="/mobile_nhrc_logo.png" alt="NHRC Logo" />
          </div>

          <h1 className="mobile-hero-title">Do not allow any abuse go unreported</h1>

          <div className="mobile-pagination-dots">
            <span className="dot active" />
            <span className="dot" />
          </div>

          <button
            type="button"
            className="btn-mobile-get-started"
            onClick={() => {
              setIsMobileSheetOpen(true);
              setSheetView('options');
            }}
          >
            Get Started
          </button>
        </div>
      </div>

      {/* ─── MOBILE BOTTOM SHEET GLIDER ─── */}
      {isMobileSheetOpen && (
        <div className="mobile-sheet-overlay" onClick={() => setIsMobileSheetOpen(false)}>
          <div
            className="mobile-sheet-content animated-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-sheet-handle" />

            {sheetView === 'options' ? (
              <div className="sheet-view-options">
                <h3 className="sheet-title">How would you like to continue?</h3>
                <p className="sheet-subtitle">You can report with or without an account.</p>

                <div className="sheet-btn-group">
                  <button
                    type="button"
                    className="sheet-btn btn-solid-green"
                    onClick={() => navigate('/signup')}
                  >
                    Create an Account
                  </button>

                  <button
                    type="button"
                    className="sheet-btn btn-white-border"
                    onClick={() => setSheetView('login')}
                  >
                    Already have an account? Login
                  </button>

                  <button
                    type="button"
                    className="sheet-btn btn-outline-green"
                    onClick={() => navigate('/complaint?from=login')}
                  >
                    File a Report
                  </button>
                </div>
              </div>
            ) : (
              <div className="sheet-view-login animated-fade">
                <button
                  type="button"
                  className="sheet-back-btn"
                  onClick={() => setSheetView('options')}
                >
                  <ArrowLeft size={16} />
                  <span>Back to Options</span>
                </button>

                <div className="login-card-header" style={{ marginBottom: 20 }}>
                  <h2>Welcome Back</h2>
                  <p>Please enter your Email and password to sign in</p>
                </div>

                <button
                  type="button"
                  className="btn-google"
                  onClick={handleGoogleSignIn}
                  disabled={googleSubmitting}
                >
                  <svg className="google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  {googleSubmitting ? 'Authenticating...' : 'Sign in with Google'}
                </button>

                <div className="divider">or</div>

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="mobileLoginEmail" className="form-label">Email</label>
                    <input
                      type="email"
                      id="mobileLoginEmail"
                      className="form-input"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="mobileLoginPassword" className="form-label">Password</label>
                    <div className="password-wrapper">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        id="mobileLoginPassword"
                        className="form-input"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <button type="submit" className="btn-submit" disabled={submitting}>
                    {submitting ? 'Signing in...' : 'Sign in'}
                  </button>
                </form>

                <div className="login-card-footer">
                  <p>
                    Don't have an account?{' '}
                    <Link to="/signup" className="signup-link">
                      Sign up
                    </Link>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── DESKTOP VIEW (≥ 769px) ─── */}
      <div className="login-container desktop-only">
        {/* Left Showcase Panel */}
        <ShowcaseGrid />

        {/* Right Form Panel */}
        <div className="login-form-container">
          <div className="login-card">
            <div className="login-card-header">
              <img src="/hrat_nhrc_logo.png" alt="HRAT Logo" className="login-card-logo" />
              <h2>Welcome Back</h2>
              <p>Please enter your Email and password to sign in</p>
            </div>

            <button
              type="button"
              className="btn-google"
              onClick={handleGoogleSignIn}
              disabled={googleSubmitting}
            >
              <svg className="google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              {googleSubmitting ? 'Authenticating with Google...' : 'Sign in with Google'}
            </button>

            <div className="divider">or</div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="loginEmail" className="form-label">Email</label>
                <input
                  type="email"
                  id="loginEmail"
                  className="form-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="loginPassword" className="form-label">Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="loginPassword"
                    className="form-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-submit" disabled={submitting}>
                {submitting ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <div className="login-card-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/signup" className="signup-link">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
