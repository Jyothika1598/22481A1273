import React from 'react';

const UrlList = ({ urls, onClickShortUrl }) => {
  const handleClick = (url) => {
    window.open(url.longUrl, '_blank');
    onClickShortUrl(url.id);
  };

  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    alert('Copied to clipboard!');
  };

  return (
    <div>
      <h2>Shortened URLs</h2>
      {urls.map((url) => {
        const shortUrl = `${window.location.origin}/${url.id}`;
        return (
          <div key={url.id}>
            <p><strong>Original:</strong> {url.longUrl}</p>
            <p>
              <strong>Short:</strong>{' '}
              <span
                style={{ color: 'blue', cursor: 'pointer' }}
                onClick={() => handleClick(url)}
              >
                {shortUrl}
              </span>{' '}
              <button onClick={() => handleCopy(shortUrl)}>Copy</button>
            </p>
            <p>Clicks: {url.clicks}</p>
            <hr />
          </div>
        );
      })}
    </div>
  );
};

export default UrlList;
