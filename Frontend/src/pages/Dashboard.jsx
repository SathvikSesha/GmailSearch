import React, { useEffect, useState } from "react";
import API from "../api/axios";
import EmailCard from "../components/EmailCard";
import "./Dashboard.css";

const Dashboard = () => {
  const [emails, setEmails] = useState([]);
  const [query, setQuery] = useState("");
  const [pageToken, setPageToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [focused, setFocused] = useState(false);

  const fetchLatest = async () => {
    try {
      const res = await API.get("/emails/latest");
      setEmails(res.data);
    } catch (error) {
      console.error(
        "Error fetching emails:",
        error.response?.data || error.message,
      );
    }
  };

  useEffect(() => {
    const init = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get("token");
      if (token) {
        localStorage.setItem("token", token);
        window.history.replaceState({}, document.title, "/dashboard");
      }
      await fetchLatest();
      setLoading(false);
    };
    init();
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setSearching(true);
    try {
      const res = await API.get(`/emails/search?query=${query}`);
      setEmails(res.data.emails);
      setPageToken(res.data.nextPageToken);
    } catch (error) {
      console.error("Search error:", error.response?.data || error.message);
    } finally {
      setSearching(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const loadMore = async () => {
    if (!pageToken) return;
    try {
      const res = await API.get(
        `/emails/search?query=${query}&pageToken=${pageToken}`,
      );
      setEmails((prev) => [...prev, ...res.data.emails]);
      setPageToken(res.data.nextPageToken);
    } catch (error) {
      console.error("Pagination error:", error.response?.data || error.message);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p className="loading-text">Loading your inbox…</p>
      </div>
    );
  }

  return (
    <div className="dash-root">
      {/* Ambient blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="grid-overlay" />

      <div className="dash-inner">
        {/* ── Header ── */}
        <header className="dash-header">
          <div className="brand">
            <div className="brand-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2z"
                  stroke="#fff"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 6l10 7 10-7"
                  stroke="#fff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="brand-name">MailSearch</span>
          </div>
          <div className="header-right">
            <div className="inbox-badge">
              <span className="badge-dot" />
              <span>{emails.length} messages</span>
            </div>
          </div>
        </header>

        {/* ── Page title ── */}
        <div className="page-title-wrap">
          <h1 className="page-title">Your Inbox</h1>
          <p className="page-sub">Search and browse your Gmail messages</p>
        </div>

        {/* ── Search Bar ── */}
        <div className={`search-wrap ${focused ? "focused" : ""}`}>
          <div className="search-icon">
            {searching ? (
              <div className="spin-sm" />
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M16.5 16.5L21 21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
          <input
            type="text"
            placeholder="Search emails by keyword, sender, subject…"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          {query && (
            <button
              className="clear-btn"
              onClick={() => {
                setQuery("");
                fetchLatest();
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
          <button
            className="search-btn"
            onClick={handleSearch}
            disabled={searching}
          >
            Search
          </button>
        </div>

        {/* ── Email List ── */}
        <div className="email-list">
          {emails.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 8l9 6 9-6"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="2"
                    y="4"
                    width="20"
                    height="16"
                    rx="3"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <p className="empty-title">No emails found</p>
              <p className="empty-sub">Try a different search term</p>
            </div>
          ) : (
            emails.map((email) => <EmailCard key={email.id} email={email} />)
          )}
        </div>

        {/* ── Load More ── */}
        {pageToken && (
          <div className="load-more-wrap">
            <button className="load-more-btn" onClick={loadMore}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5v14M5 12l7 7 7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Load more results
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
