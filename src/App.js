import React, { useState } from 'react';
import './App.css';

function App() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleShorten = async () => {
    setError('');
    setShortUrl('');
    
    if (!originalUrl) {
      setError('Please enter a URL to shorten!');
      return;
    }

    // Basic URL validation
    try {
      new URL(originalUrl);
    } catch {
      setError('Please enter a valid URL (e.g., https://example.com)');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl })
      });
      
      if (!response.ok) {
        throw new Error('Failed to shorten URL. Please try again.');
      }
      
      const data = await response.json();
      setShortUrl(data.shortUrl);
      showToast('URL shortened successfully!', 'success');
      
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleShorten();
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      showToast('URL copied to clipboard!', 'success');
    } catch (err) {
      console.error('Failed to copy: ', err);
      showToast('Failed to copy URL', 'error');
    }
  };

  return (
    <div className="container">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* Header Section */}
      <div className="header">
        <h1 className="logo">URL Shortener</h1>
        <p className="description">Shorten your link with a click of a button</p>
      </div>

      {/* New Tall Container - URL Shortener */}
      <div className="new-tall-container">
        <div className="new-input-group">
          <input
            type="text"
            className="new-input-field"
            placeholder="Paste your long URL here (e.g., https://example.com/very/long/url)"
            value={originalUrl}
            onChange={e => setOriginalUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
        </div>

        <button 
          className="new-btn" 
          onClick={handleShorten}
          disabled={isLoading || !originalUrl.trim()}
        >
          {isLoading ? (
            <>
              <span className="loading"></span>
              Shortening...
            </>
          ) : (
            'Shorten URL'
          )}
        </button>

        {/* Result Display */}
        {shortUrl && (
          <div className="new-result">
            <p>
              <span className="success-checkmark"></span>
              Your shortened URL is ready!
            </p>
            <a 
              href={shortUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={copyToClipboard}
            >
              {shortUrl}
            </a>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', opacity: 0.7 }}>
              Click to copy to clipboard
            </p>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="new-error">
            {error}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="footer">
        <p>Built with <span className="heart">❤️</span> by Oseaghe</p>
        
      </div>
    </div>
  );
}

export default App;