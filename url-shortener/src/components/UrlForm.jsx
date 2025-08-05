import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const UrlForm = ({ onAdd }) => {
  const [longUrl, setLongUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = uuidv4().slice(0, 6);
    onAdd({ id, longUrl, clicks: 0 });
    setLongUrl('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="url"
        placeholder="Enter your URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        required
      />
      <button type="submit">Shorten</button>
    </form>
  );
};

export default UrlForm;
