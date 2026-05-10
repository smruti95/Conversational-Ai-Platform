import React, { createContext, useState, useContext, useEffect } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('local_ai_chats');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeChatId, setActiveChatId] = useState(() => {
    const saved = localStorage.getItem('local_ai_active_chat');
    return saved || null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [currentModel, setCurrentModel] = useState('llama3');

  useEffect(() => {
    localStorage.setItem('local_ai_chats', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    if (activeChatId) {
      localStorage.setItem('local_ai_active_chat', activeChatId);
    } else {
      localStorage.removeItem('local_ai_active_chat');
    }
  }, [activeChatId]);

  const activeChat = chats.find(c => c.id === activeChatId);
  const messages = activeChat ? activeChat.messages : [];

  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now()
    };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    return newChat.id;
  };

  const selectChat = (id) => {
    setActiveChatId(id);
  };

  const deleteChat = (id) => {
    setChats(prev => prev.filter(c => c.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
    }
  };

  const addMessage = (role, content, customId = null) => {
    const messageId = customId || Date.now().toString();
    let currentChatId = activeChatId;
    
    if (!currentChatId) {
      currentChatId = Date.now().toString();
      const newChat = {
        id: currentChatId,
        title: role === 'user' ? (content.slice(0, 30) + (content.length > 30 ? '...' : '')) : 'New Chat',
        messages: [{ id: messageId, role, content }],
        createdAt: Date.now()
      };
      setChats(prev => [newChat, ...prev]);
      setActiveChatId(currentChatId);
      return { messageId, chatId: currentChatId };
    }

    setChats(prev => prev.map(chat => {
      if (chat.id === currentChatId) {
        const newMessages = [...chat.messages, { id: messageId, role, content }];
        // Update title if it's the first user message
        let newTitle = chat.title;
        if (role === 'user' && chat.messages.length === 0) {
          newTitle = content.slice(0, 30) + (content.length > 30 ? '...' : '');
        }
        return { ...chat, messages: newMessages, title: newTitle };
      }
      return chat;
    }));

    return { messageId, chatId: currentChatId };
  };

  const updateMessage = (chatId, messageId, newContent) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.map(msg => 
            msg.id === messageId ? { ...msg, content: newContent } : msg
          )
        };
      }
      return chat;
    }));
  };

  const deleteMessage = (chatId, messageId) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.filter(msg => msg.id !== messageId)
        };
      }
      return chat;
    }));
  };

  const setStreamingMessage = (chatId, messageId, content) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.map(msg => 
            msg.id === messageId ? { ...msg, content } : msg
          )
        };
      }
      return chat;
    }));
  };

  return (
    <ChatContext.Provider value={{ 
      chats,
      activeChatId,
      activeChat,
      messages, 
      setChats,
      setActiveChatId,
      createNewChat,
      selectChat,
      deleteChat,
      addMessage, 
      updateMessage,
      deleteMessage,
      setStreamingMessage,
      isLoading, 
      setIsLoading,
      currentModel,
      setCurrentModel
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = () => useContext(ChatContext);
