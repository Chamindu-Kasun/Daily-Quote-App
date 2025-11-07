'use client';

import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function MessageSaver() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveMessage = async () => {
    if (!message.trim()) {
      setStatus({ type: 'error', text: '❌ Please enter a message' });
      return;
    }

    setIsLoading(true);
    setStatus({ type: '', text: '' });

    try {
      await addDoc(collection(db, 'messages'), {
        text: message.trim(),
        createdAt: serverTimestamp()
      });

      setMessage('');
      setStatus({ type: 'success', text: '✅ Message saved successfully!' });
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setStatus({ type: '', text: '' });
      }, 3000);
    } catch (error) {
      console.error('Error saving message:', error);
      setStatus({ type: 'error', text: '❌ Failed to save message. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSaveMessage();
    }
  };

  return (
    <div className="message-saver">
      <div className="container">
        <h1 className="title">💬 Think_Tech_LK Daily Quote</h1>
        
        <div className="form-container">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type or paste your daily quote here..."
            className="message-textarea"
            rows={6}
          />
          
          <button
            onClick={handleSaveMessage}
            disabled={isLoading || !message.trim()}
            className={`save-button ${isLoading ? 'loading' : ''}`}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Saving...
              </>
            ) : (
              'Save Message'
            )}
          </button>
          
          {status.text && (
            <div className={`status-message ${status.type}`}>
              {status.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}