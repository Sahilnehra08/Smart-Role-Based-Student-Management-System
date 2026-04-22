import React, { useState } from "react";
import "./UrlShortener.css";

const UrlShortener = () => {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShorten = async () => {
    if (!longUrl.trim()) return;
    
    if (!longUrl.startsWith("http://") && !longUrl.startsWith("https://")) {
      setError("Please enter a valid URL (including http/https).");
      setShortUrl("");
      return;
    }

    setError(false);
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: longUrl,
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.text();
      setShortUrl(data);
    } catch (err) {
      console.error(err);
      setError("Failed to connect to the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="app-wrapper">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <div className="container">
        <header className="header">
          <div className="logo-container">
            <div className="logo-circle">
              <span role="img" aria-label="bolt">⚡</span>
            </div>
            <div className="logo-text">TINY.</div>
          </div>
          <h1 className="main-title">
            Optimize your <span>links</span>
          </h1>
          <p className="subtitle">
            Create powerful, concise, and professional short links in seconds.
          </p>
        </header>

        <main className="main-card">
          <div className="input-wrapper">
            <input
              type="url"
              className="url-input"
              placeholder="Paste your long link here..."
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleShorten()}
            />
            
            <button
              className="btn-shorten"
              onClick={handleShorten}
              disabled={loading}
            >
              {loading ? (
                <div className="loader"></div>
              ) : (
                <>
                  Shorten URL
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="error-msg">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {error}
            </div>
          )}

          {shortUrl && (
            <div className="result-container">
              <div className="result-card">
                <div className="result-label">
                  <div className="pulse-dot"></div>
                  Link Generated
                </div>
                <div className="short-url-box">
                  <div className="short-url">{shortUrl}</div>
                  <button
                    className={`btn-copy ${copied ? "copied" : ""}`}
                    onClick={handleCopy}
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="original-label">
                  Original: {longUrl.length > 50 ? longUrl.substring(0, 47) + "..." : longUrl}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default UrlShortener;
