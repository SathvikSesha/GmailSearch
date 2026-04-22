import React, { useEffect, useState } from "react";

const Login = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/google`);
    const data = await res.json();
    window.location.href = data.url;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .login-root {
          min-height: 100vh;
          background: #0a0a0f;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          position: relative;
        }

        /* Ambient blobs */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.18;
          pointer-events: none;
        }
        .blob-1 {
          width: 500px; height: 500px;
          background: #5b4fff;
          top: -120px; left: -100px;
          animation: drift1 12s ease-in-out infinite alternate;
        }
        .blob-2 {
          width: 350px; height: 350px;
          background: #00d4ff;
          bottom: -80px; right: -60px;
          animation: drift2 10s ease-in-out infinite alternate;
        }
        .blob-3 {
          width: 220px; height: 220px;
          background: #ff6b6b;
          top: 50%; left: 60%;
          animation: drift3 14s ease-in-out infinite alternate;
        }

        @keyframes drift1 { from { transform: translate(0,0) scale(1); } to { transform: translate(40px, 60px) scale(1.1); } }
        @keyframes drift2 { from { transform: translate(0,0) scale(1); } to { transform: translate(-30px, -40px) scale(1.08); } }
        @keyframes drift3 { from { transform: translate(0,0); } to { transform: translate(-60px, 30px); } }

        /* Grid overlay */
        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        /* Card */
        .card {
          position: relative;
          width: 420px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          padding: 48px 44px;
          backdrop-filter: blur(20px);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.04) inset,
            0 40px 80px rgba(0,0,0,0.5);
          opacity: ${mounted ? 1 : 0};
          transform: ${mounted ? "translateY(0)" : "translateY(24px)"};
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        /* Top badge */
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(91,79,255,0.15);
          border: 1px solid rgba(91,79,255,0.3);
          border-radius: 100px;
          padding: 5px 13px;
          margin-bottom: 28px;
        }
        .badge-dot {
          width: 6px; height: 6px;
          background: #5b4fff;
          border-radius: 50%;
          box-shadow: 0 0 6px #5b4fff;
          animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        .badge-text {
          font-size: 11px;
          font-weight: 500;
          color: #a99dff;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        /* Heading */
        .heading {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }
        .heading span {
          background: linear-gradient(90deg, #5b4fff, #00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtext {
          font-size: 14px;
          color: rgba(255,255,255,0.38);
          line-height: 1.6;
          margin-bottom: 36px;
        }

        /* Divider */
        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
        }
        .divider-line { flex: 1; height: 1px; background: rgba(255,255,255,0.08); }
        .divider-text { font-size: 11px; color: rgba(255,255,255,0.25); text-transform: uppercase; letter-spacing: 0.08em; }

        /* Google Button */
        .google-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: #fff;
          color: #111;
          border: none;
          border-radius: 14px;
          padding: 15px 24px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        .google-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        .google-btn:active { transform: translateY(0); }
        .google-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        .google-btn:hover::after { transform: translateX(100%); }

        .google-icon { width: 20px; height: 20px; flex-shrink: 0; }

        /* Footer */
        .footer-note {
          margin-top: 24px;
          text-align: center;
          font-size: 12px;
          color: rgba(255,255,255,0.2);
          line-height: 1.6;
        }
      `}</style>

      <div className="login-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="grid-overlay" />

        <div className="card">
          <div className="badge">
            <span className="badge-dot" />
            <span className="badge-text">Secure Access</span>
          </div>

          <h1 className="heading">
            Your inbox,
            <br />
            <span>intelligently</span> searched.
          </h1>
          <p className="subtext">
            Connect your Gmail account to start searching through your emails
            with speed and precision.
          </p>

          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">Continue with</span>
            <div className="divider-line" />
          </div>

          <button className="google-btn" onClick={handleLogin}>
            <svg className="google-icon" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <p className="footer-note">
            By signing in, you agree to allow read access
            <br />
            to your Gmail messages. We never store your emails.
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
