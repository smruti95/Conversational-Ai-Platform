import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';
import { useChat } from '../hooks/useChat';
import Message from './Message';
import Loader from './Loader';

const ChatBox = () => {
  const [input, setInput] = useState('');
  const { activeChat, activeChatId, isLoading, createNewChat } = useChatContext();
  const { sendMessage } = useChat();
  const scrollRef = useRef(null);
  const messages = activeChat ? activeChat.messages : [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="glass animate-fade-in" style={{
      width: '100%',
      maxWidth: '800px',
      height: 'calc(100vh - 160px)',
      borderRadius: '24px',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      boxShadow: 'var(--shadow)',
      zIndex: 1
    }}>
      {/* Messages Area */}
      <div 
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {!activeChatId ? (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            textAlign: 'center',
            gap: '1.5rem'
          }}>
            <Sparkles size={64} strokeWidth={1} color="var(--primary)" />
            <div>
              <h2 style={{ color: 'var(--text)', marginBottom: '0.75rem', fontSize: '1.75rem' }}>Welcome to Local AI</h2>
              <p style={{ maxWidth: '400px', fontSize: '1.1rem' }}>Select a chat from the sidebar or start a new conversation.</p>
            </div>
            <button 
              onClick={createNewChat}
              style={{
                background: 'var(--primary)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
              }}
            >
              Start New Chat
            </button>
          </div>
        ) : messages.length === 0 ? (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            textAlign: 'center',
            gap: '1rem'
          }}>
            <Sparkles size={48} strokeWidth={1} />
            <div>
              <h2 style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>New Conversation</h2>
              <p style={{ maxWidth: '400px' }}>Ask me anything! I'm running locally on your machine.</p>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <Message key={msg.id} id={msg.id} role={msg.role} content={msg.content} />
          ))
        )}

        {isLoading && <Loader />}
      </div>

      {/* Input Area */}
      <div style={{
        padding: '1.5rem 2rem',
        borderTop: '1px solid var(--border)',
        background: 'rgba(255, 255, 255, 0.02)'
      }}>
        <form 
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'var(--surface)',
            padding: '0.5rem 0.5rem 0.5rem 1.25rem',
            borderRadius: '16px',
            border: '1px solid var(--border)'
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
            style={{
              flex: 1,
              background: 'transparent',
              color: 'var(--text)',
              fontSize: '1rem',
              padding: '0.5rem 0'
            }}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            style={{
              background: input.trim() ? 'var(--primary)' : 'var(--surface-secondary)',
              color: 'white',
              padding: '0.75rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: isLoading ? 0.5 : 1
            }}
          >
            <Send size={20} />
          </button>
        </form>
        <p style={{
          textAlign: 'center',
          fontSize: '0.7rem',
          color: 'var(--text-muted)',
          marginTop: '0.75rem'
        }}>
          AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};

export default ChatBox;
