import React, { useState, useEffect, useRef } from 'react';
import './AiAssist.css';

const AIChatbot = () => {
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! How can I help you today?' }
  ]);
  const [prompt, setPrompt] = useState('');
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!prompt.trim()) return;

    // Add user message
    const userMessage = { type: 'user', text: prompt };
    setMessages(function(prev) {
      return [...prev, userMessage];
    });
    
    // Add to history
    setHistory(function(prev) {
      return [...prev, prompt];
    });
    
    // Clear input and set loading
    setPrompt('');
    setIsLoading(true);

    try {
      // Call Ollama API
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama2',
          prompt: prompt,
          stream: false,
          options: {
            temperature: 0.7,
            max_tokens: 500
          }
        }),
      });

      const data = await response.json();
      
      // Add bot response
      setMessages(function(prev) {
        return [...prev, { 
          type: 'bot', 
          text: data.response || 'Sorry, I could not process your request.' 
        }];
      });
    } catch (error) {
      console.error('Error calling Ollama:', error);
      setMessages(function(prev) {
        return [...prev, { 
          type: 'bot', 
          text: 'Error: Could not connect to Ollama. Make sure Ollama is running locally.' 
        }];
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = function() {
    setMessages([{ type: 'bot', text: 'Chat cleared. How can I help you?' }]);
  };

  const clearHistory = function() {
    setHistory([]);
  };

  return React.createElement(
    'div',
    { className: 'ai-container' },
    
    // HEADER
    React.createElement(
      'header',
      { className: 'ai-header' },
      React.createElement('h1', null, 'AI Assist'),
      React.createElement(
        'div',
        { className: 'header-actions' },
        React.createElement('button', { onClick: clearChat, className: 'clear-btn' }, 'Clear Chat'),
        React.createElement('button', { onClick: clearHistory, className: 'clear-btn' }, 'Clear History')
      )
    ),
    
    React.createElement(
      'div',
      { className: 'ai-body' },
      
      // HISTORY SIDEBAR
      React.createElement(
        'aside',
        { className: 'ai-history' },
        React.createElement('h3', null, 'Search History'),
        history.length > 0 
          ? history.map(function(item, index) {
              return React.createElement(
                'div',
                { 
                  key: index, 
                  className: 'history-item',
                  onClick: function() { setPrompt(item); }
                },
                item.length > 30 ? item.substring(0, 30) + '...' : item
              );
            })
          : React.createElement('p', { className: 'empty-history' }, 'No search history yet')
      ),
      
      // CHAT MAIN AREA
      React.createElement(
        'main',
        { className: 'ai-chat' },
        React.createElement(
          'div',
          { className: 'chat-window' },
          messages.map(function(msg, index) {
            return React.createElement(
              'div',
              {
                key: index,
                className: 'chat-bubble ' + msg.type
              },
              msg.text
            );
          }),
          isLoading && React.createElement(
            'div',
            { className: 'chat-bubble bot loading' },
            React.createElement(
              'div',
              { className: 'typing-indicator' },
              React.createElement('span', null),
              React.createElement('span', null),
              React.createElement('span', null)
            )
          ),
          React.createElement('div', { ref: chatEndRef })
        ),
        
        // PROMPT BOX
        React.createElement(
          'div',
          { className: 'chat-input-container' },
          React.createElement('textarea', {
            className: 'chat-input',
            placeholder: 'Type your issue',
            value: prompt,
            onChange: function(e) { setPrompt(e.target.value); },
            onKeyPress: handleKeyPress,
            rows: '3',
            disabled: isLoading
          }),
          React.createElement(
            'button',
            { 
              onClick: handleSend, 
              className: 'send-btn',
              disabled: isLoading || !prompt.trim()
            },
            isLoading ? 'Sending...' : 'Send'
          )
        )
      )
    )
  );
};

export default AIChatbot;