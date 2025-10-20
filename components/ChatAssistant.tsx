
import React, { useState, useRef, useEffect } from 'react';
import { runChat } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.sender === 'user';
    return (
        <div className={`flex items-end ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`px-4 py-2 rounded-2xl max-w-xs md:max-w-md ${isUser ? 'bg-primary text-white rounded-br-none' : 'bg-gray-200 text-text-primary rounded-bl-none'}`}>
                {message.text}
            </div>
        </div>
    );
};

export const ChatAssistant: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        { sender: 'ai', text: "Hello! How can I help you find the freshest products today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;
        
        const userMessage: ChatMessage = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const aiResponse = await runChat(userMessage.text);
            setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => [...prev, { sender: 'ai', text: "I'm having some trouble right now. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    const ChatIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.834 8.834 0 01-4.28-.99a.5.5 0 00-.54.05L2.83 17.6a.5.5 0 01-.71-.7l1.55-2.33a.5.5 0 00-.05-.54A8.835 8.835 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.707 11.293a1 1 0 00-1.414 1.414l1.414-1.414zM10 8a1 1 0 100-2 1 1 0 000 2zm0 4a1 1 0 100-2 1 1 0 000 2zm4-4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
    );

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-primary h-16 w-16 rounded-full shadow-lg flex items-center justify-center z-50 hover:bg-primary-dark transition-transform transform hover:scale-110"
            >
                <ChatIcon />
            </button>
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-full max-w-sm h-[60vh] bg-surface rounded-xl shadow-2xl flex flex-col z-50">
                    <div className="bg-primary text-white p-4 rounded-t-xl">
                        <h3 className="font-bold text-lg text-center">FarmFresh Assistant</h3>
                    </div>
                    <div className="flex-grow p-4 overflow-y-auto space-y-4">
                        {messages.map((msg, index) => <ChatBubble key={index} message={msg} />)}
                        {isLoading && <ChatBubble message={{sender: 'ai', text: 'Typing...'}}/>}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="p-4 border-t flex items-center">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask me anything..."
                            className="flex-grow border rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled={isLoading}
                        />
                        <button onClick={handleSend} disabled={isLoading} className="ml-3 bg-primary text-white p-2 rounded-full hover:bg-primary-dark disabled:bg-gray-400">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};
