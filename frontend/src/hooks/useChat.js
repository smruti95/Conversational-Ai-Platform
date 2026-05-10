import { useChatContext } from '../context/ChatContext';
import { chatApi } from '../api/chatApi';

export const useChat = () => {
  const {
    activeChat,
    activeChatId,
    addMessage,
    setStreamingMessage,
    setIsLoading,
    currentModel
  } = useChatContext();

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // Get current chat history
    const history = activeChat ? activeChat.messages.map(m => ({ role: m.role, content: m.content })) : [];

    // Add user message and capture chatId
    const { chatId } = addMessage('user', text);
    
    // Add assistant placeholder
    const assistantMsgId = Date.now().toString() + '-assistant';
    addMessage('assistant', '', assistantMsgId);

    setIsLoading(true);

    try {
      const response = await chatApi.sendMessage(text, history, currentModel);

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `HTTP ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;

        // Update assistant message using its ID and captured chatId
        setStreamingMessage(chatId, assistantMsgId, fullText);
      }

      if (fullText === '') {
        setStreamingMessage(chatId, assistantMsgId, '(No response received. Check if Ollama is running.)');
      }

    } catch (error) {
      console.error('Chat error:', error);
      setStreamingMessage(chatId, assistantMsgId, `Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return { sendMessage };
};
