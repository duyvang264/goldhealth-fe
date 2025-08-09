import React, { useEffect, useState } from 'react';
import { getHelloMessage } from '../services/api';

function Hello() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHelloMessage()
      .then(msg => {
        setMessage(msg);
        setLoading(false);
      })
      .catch(() => {
        setMessage('Failed to load message');
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  return <div>{message}</div>;
}

export default Hello;
