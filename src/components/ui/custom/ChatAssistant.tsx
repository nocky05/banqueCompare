import { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2, 
  Maximize2, 
  Bot,
  User,
  Sparkles,
  PiggyBank,
  Calculator
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { ChatMessage } from '@/types';

interface ChatAssistantProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export function ChatAssistant({
  messages,
  onSendMessage,
  isOpen,
  onToggle,
  className
}: ChatAssistantProps) {
  const [inputValue, setInputValue] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [showCommands, setShowCommands] = useState(false);
  const [suggestedCommand, setSuggestedCommand] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const commands = [
    { id: 'analyste', label: 'Analyse Expert MM', icon: <Sparkles className="w-3 h-3" />, route: '/analyste-premium', keywords: ['mobile', 'money', 'wave', 'orange', 'mtn', 'frais', 'transfert'] },
    { id: 'comparaison', label: 'Comparer les banques', icon: <Bot className="w-3 h-3" />, route: '/comparateur', keywords: ['comparer', 'choisir', 'banque', 'meilleure', 'recommandation'] },
    { id: 'simulation_epargne', label: 'Simulation Épargne', icon: <PiggyBank className="w-3 h-3" />, route: '/simulateur', keywords: ['épargne', 'économiser', 'gagner', 'livret', 'placement'] },
    { id: 'simulation_credit', label: 'Simulation Crédit', icon: <Calculator className="w-3 h-3" />, route: '/simulateur-credit', keywords: ['crédit', 'emprunt', 'prêt', 'immobilier', 'mensualité', 'auto'] },
  ];

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, isMinimized]);

  useEffect(() => {
    const val = inputValue.toLowerCase();
    if (val === '/') {
        setShowCommands(true);
        setSuggestedCommand(null);
    } else if (val.length > 3) {
        const match = commands.find(cmd => cmd.keywords.some(k => val.includes(k.toLowerCase())));
        if (match) {
            setShowCommands(true);
            setSuggestedCommand(match.id);
        } else {
            setShowCommands(false);
            setSuggestedCommand(null);
        }
    } else if (val.length === 0) {
        setShowCommands(false);
        setSuggestedCommand(null);
    }
  }, [inputValue]);

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleCommandClick = (cmd: typeof commands[0]) => {
    onToggle(); // Close chat
    navigate(cmd.route);
    setInputValue('');
    setShowCommands(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSendMessage(suggestion);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        className={cn(
          'fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg',
          'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
          'flex items-center justify-center',
          className
        )}
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <div 
      className={cn(
        'fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden',
        'border border-slate-200 flex flex-col',
        'transition-all duration-300',
        isMinimized ? 'h-14' : 'h-[500px]',
        className
      )}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-sm">Assistant BanqueCompare</h4>
            <p className="text-xs text-blue-100">En ligne</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7 text-white hover:bg-white/20"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7 text-white hover:bg-white/20"
            onClick={onToggle}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex gap-3',
                    message.role === 'user' ? 'flex-row-reverse' : ''
                  )}
                >
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                      message.role === 'user' 
                        ? 'bg-blue-500' 
                        : 'bg-gradient-to-br from-purple-500 to-purple-600'
                    )}
                  >
                    {message.role === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm',
                      message.role === 'user'
                        ? 'bg-blue-500 text-white rounded-br-md'
                        : 'bg-slate-100 text-slate-700 rounded-bl-md'
                    )}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                    <span className="text-xs opacity-60 mt-1 block">
                      {message.timestamp.toLocaleTimeString('fr-FR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Suggestions */}
              {messages[messages.length - 1]?.suggestions && (
                <div className="flex flex-wrap gap-2 mt-3 ml-11">
                  {messages[messages.length - 1].suggestions!.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full
                               hover:bg-blue-100 transition-colors text-left"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-100 bg-slate-50 relative">
            
            {/* Slash Commands Menu */}
            <AnimatePresence>
              {showCommands && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute bottom-full left-4 right-4 mb-2 bg-white rounded-xl shadow-2xl border border-blue-100 overflow-hidden z-50"
                >
                  <div className="p-2 border-b border-slate-50 bg-slate-50/50">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">
                        {suggestedCommand ? "Suggestion magique" : "Commandes rapides"}
                    </p>
                  </div>
                  <div className="p-1">
                    {commands.map((cmd) => (
                      <button
                        key={cmd.id}
                        onClick={() => handleCommandClick(cmd)}
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all group",
                            suggestedCommand === cmd.id ? "bg-blue-600 text-white shadow-lg scale-[1.02]" : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                        )}
                      >
                        <div className={cn(
                            "w-6 h-6 rounded-md flex items-center justify-center transition-colors",
                            suggestedCommand === cmd.id ? "bg-white/20" : "bg-slate-100 group-hover:bg-blue-100"
                        )}>
                           {cmd.icon}
                        </div>
                        <span className="font-medium">{cmd.label}</span>
                        {suggestedCommand === cmd.id && <Sparkles className="w-3 h-3 ml-auto animate-pulse" />}
                        <span className={cn(
                            "text-[10px] font-mono",
                            suggestedCommand === cmd.id ? "text-blue-100" : "ml-auto text-slate-400"
                        )}>/{cmd.id}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Posez votre question..."
                className="flex-1 bg-white"
              />
              <Button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                size="icon"
                className="bg-blue-500 hover:bg-blue-600"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center">
              L&apos;assistant peut faire des erreurs. Vérifiez les informations importantes.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
