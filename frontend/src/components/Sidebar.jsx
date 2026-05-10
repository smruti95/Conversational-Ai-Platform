import React from 'react';
import { Plus, MessageSquare, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { chats, activeChatId, createNewChat, selectChat, deleteChat } = useChatContext();

  return (
    <div 
      className={`sidebar-glass ${isOpen ? 'open' : 'closed'}`}
      style={{
        width: isOpen ? '300px' : '0px',
        height: '100vh',
        background: 'rgba(10, 10, 15, 0.8)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 100
      }}
    >
      {/* Toggle Button */}
      <button 
        onClick={toggleSidebar}
        style={{
          position: 'absolute',
          right: '-12px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          background: 'var(--primary)',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          cursor: 'pointer',
          zIndex: 101,
          boxShadow: '0 0 10px var(--primary)'
        }}
      >
        {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>

      {/* Sidebar Content */}
      <div style={{ 
        padding: '1.5rem', 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%',
        width: '300px',
        opacity: isOpen ? 1 : 0,
        transition: 'opacity 0.2s'
      }}>
        <h2 style={{ 
          fontSize: '1.25rem', 
          fontWeight: '700', 
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: 'var(--text)'
        }}>
          <span style={{ 
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            padding: '8px',
            borderRadius: '12px',
            display: 'flex'
          }}>
            <MessageSquare size={20} color="white" />
          </span>
          AI History
        </h2>

        <button 
          onClick={createNewChat}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1rem',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            color: 'var(--text)',
            cursor: 'pointer',
            marginBottom: '1.5rem',
            transition: 'all 0.2s ease',
            fontSize: '1rem'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = 'var(--primary)';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.2)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <Plus size={20} color="var(--primary)" />
          New Chat
        </button>

        <div style={{ 
          flex: 1, 
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          paddingRight: '0.5rem'
        }} className="custom-scrollbar">
          {chats.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              color: 'var(--text-muted)', 
              marginTop: '2rem',
              fontSize: '0.9rem'
            }}>
              No chat history yet
            </div>
          ) : (
            chats.map(chat => (
              <div 
                key={chat.id}
                onClick={() => selectChat(chat.id)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  background: activeChatId === chat.id ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: `1px solid ${activeChatId === chat.id ? 'var(--primary)' : 'transparent'}`,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s',
                  group: 'true'
                }}
                className="chat-item"
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem',
                  overflow: 'hidden',
                  flex: 1
                }}>
                  <MessageSquare size={16} color={activeChatId === chat.id ? 'var(--primary)' : 'var(--text-muted)'} />
                  <span style={{ 
                    fontSize: '0.9rem', 
                    color: activeChatId === chat.id ? 'var(--text)' : 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {chat.title}
                  </span>
                </div>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteChat(chat.id);
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: activeChatId === chat.id ? 1 : 0
                  }}
                  className="delete-btn"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
