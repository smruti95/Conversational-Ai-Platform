import React, { useState } from 'react';
import { User, Bot, Trash2, Edit2, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useChatContext } from '../context/ChatContext';

const Message = ({ id, role, content }) => {
  const isUser = role === 'user';
  const { activeChatId, updateMessage, deleteMessage } = useChatContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(content);

  const handleSave = () => {
    updateMessage(activeChatId, id, editContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditContent(content);
    setIsEditing(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="message-container"
      style={{
        display: 'flex',
        flexDirection: isUser ? 'row-reverse' : 'row',
        gap: '0.75rem',
        marginBottom: '1.5rem',
        alignItems: 'flex-start',
        position: 'relative'
      }}
    >
      <div style={{
        width: '36px',
        height: '36px',
        borderRadius: '10px',
        background: isUser ? 'var(--primary)' : 'var(--surface-secondary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: isUser ? '0 0 10px rgba(99, 102, 241, 0.3)' : 'none'
      }}>
        {isUser ? <User size={20} color="white" /> : <Bot size={20} color="var(--primary)" />}
      </div>

      <div 
        style={{
          maxWidth: '80%',
          padding: '0.875rem 1.25rem',
          borderRadius: '18px',
          borderTopRightRadius: isUser ? '4px' : '18px',
          borderTopLeftRadius: isUser ? '18px' : '4px',
          background: isUser ? 'var(--primary)' : 'var(--surface-secondary)',
          color: isUser ? 'white' : 'var(--text)',
          fontSize: '0.9375rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          whiteSpace: 'pre-wrap',
          position: 'relative'
        }}
        onMouseEnter={(e) => {
          const actions = e.currentTarget.querySelector('.message-actions');
          if (actions) actions.style.opacity = '1';
        }}
        onMouseLeave={(e) => {
          const actions = e.currentTarget.querySelector('.message-actions');
          if (actions) actions.style.opacity = '0';
        }}
      >
        {isEditing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '200px' }}>
            <textarea 
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                color: 'inherit',
                padding: '0.5rem',
                fontSize: 'inherit',
                fontFamily: 'inherit',
                resize: 'vertical',
                minHeight: '60px'
              }}
            />
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <button onClick={handleSave} style={{ background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer' }}>
                <Check size={14} />
              </button>
              <button onClick={handleCancel} style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer' }}>
                <X size={14} />
              </button>
            </div>
          </div>
        ) : (
          <>
            {content}
            <div 
              className="message-actions"
              style={{
                position: 'absolute',
                top: '-10px',
                right: isUser ? 'auto' : '-40px',
                left: isUser ? '-40px' : 'auto',
                display: 'flex',
                gap: '0.25rem',
                opacity: 0,
                transition: 'opacity 0.2s',
                background: 'var(--surface)',
                padding: '4px',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                zIndex: 10
              }}
            >
              <button 
                onClick={() => setIsEditing(true)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px' }}
              >
                <Edit2 size={12} />
              </button>
              <button 
                onClick={() => deleteMessage(activeChatId, id)}
                style={{ background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer', padding: '2px' }}
              >
                <Trash2 size={12} />
              </button>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default Message;
