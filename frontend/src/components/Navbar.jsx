import React from 'react';
import { Bot, Sparkles, Trash2, Moon, Sun, LogOut, User as UserIcon } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { clearChat, currentModel, setCurrentModel } = useChatContext();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <nav className="glass" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.75rem 1.5rem',
      margin: '0.75rem',
      borderRadius: '16px',
      zIndex: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: 'var(--primary)',
          padding: '0.5rem',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Bot size={22} color="white" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.1rem', fontWeight: '700', letterSpacing: '-0.02em', color: 'var(--text)' }}>
            Local<span style={{ color: 'var(--primary)' }}>AI</span>
          </h1>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{user ? `@${user.username}` : 'AI Assistant'}</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <select 
          value={currentModel} 
          onChange={(e) => setCurrentModel(e.target.value)}
          className="glass"
          style={{
            padding: '0.4rem 0.75rem',
            borderRadius: '10px',
            color: 'var(--text)',
            fontSize: '0.8rem',
            cursor: 'pointer'
          }}
        >
          <option value="llama3">Llama 3</option>
          <option value="llama3.2">Llama 3.2</option>
          <option value="mistral">Mistral</option>
          <option value="phi3">Phi 3</option>
        </select>

        <button 
          onClick={toggleTheme}
          className="glass"
          style={{
            color: 'var(--text)',
            padding: '0.5rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button 
          onClick={clearChat}
          style={{
            background: 'var(--surface-secondary)',
            color: 'var(--text)',
            padding: '0.5rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Clear Chat"
        >
          <Trash2 size={18} />
        </button>

        <div style={{ height: '24px', width: '1px', background: 'var(--border)', margin: '0 0.25rem' }}></div>

        <button 
          onClick={logout}
          style={{
            background: 'hsla(0, 80%, 50%, 0.1)',
            color: 'hsl(0, 80%, 60%)',
            padding: '0.5rem 0.75rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.85rem',
            fontWeight: '600'
          }}
          title="Logout"
        >
          <LogOut size={18} />
          <span className="hide-mobile">Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
