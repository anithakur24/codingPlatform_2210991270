import React, { forwardRef, useState, useEffect } from 'react';
import { FileItem, User } from '../types';
import { getLanguageIcon } from '../utils/fileIcons';

interface CodeEditorProps {
  file: FileItem;
  onChange: (content: string) => void;
  users: User[];
  currentUser: User | null;
}

export const CodeEditor = forwardRef<any, CodeEditorProps>(({
  file,
  onChange,
  users,
  currentUser
}, ref) => {
  const [content, setContent] = useState(file.content || '');
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });

  useEffect(() => {
    setContent(file.content || '');
  }, [file.content]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    onChange(newContent);
    
    // Update cursor position
    const textarea = e.target;
    const lines = newContent.substr(0, textarea.selectionStart).split('\n');
    setCursorPosition({
      line: lines.length,
      column: lines[lines.length - 1].length + 1
    });
  };

  const getLineNumbers = () => {
    const lines = content.split('\n');
    return lines.map((_, index) => index + 1);
  };

  const syntaxHighlight = (code: string) => {
    if (!file.language) return code;
    
    let highlighted = code;
    
    // Basic syntax highlighting patterns
    const patterns = {
      javascript: {
        keywords: /(function|const|let|var|if|else|for|while|return|class|import|export|from|async|await|try|catch)\b/g,
        strings: /(["'`])((?:\\.|(?!\1)[^\\\r\n])*?)\1/g,
        comments: /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm,
        numbers: /\b\d+(\.\d+)?\b/g
      },
      python: {
        keywords: /(def|class|if|elif|else|for|while|return|import|from|as|try|except|finally|with|lambda|yield)\b/g,
        strings: /(["'`])((?:\\.|(?!\1)[^\\\r\n])*?)\1/g,
        comments: /(#.*$)/gm,
        numbers: /\b\d+(\.\d+)?\b/g
      },
      css: {
        properties: /([a-zA-Z-]+)(?=\s*:)/g,
        values: /:\s*([^;}\n]+)/g,
        selectors: /([.#]?[a-zA-Z][a-zA-Z0-9-_]*)\s*{/g,
        comments: /(\/\*[\s\S]*?\*\/)/g
      }
    };

    return highlighted;
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-900 relative">
      {/* File tab */}
      <div className="h-12 bg-gray-800 border-b border-gray-700 flex items-center px-4">
        <div className="flex items-center space-x-2 bg-gray-700 px-3 py-1.5 rounded-lg">
          <span className="text-lg">{getLanguageIcon(file.language)}</span>
          <span className="text-sm font-medium text-white">{file.name}</span>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" title="Live collaboration active" />
        </div>
        
        {users.length > 0 && (
          <div className="flex items-center ml-4 space-x-2">
            <span className="text-xs text-gray-400">Active collaborators:</span>
            <div className="flex -space-x-2">
              {users.slice(0, 4).map((user) => (
                <div
                  key={user.id}
                  className="w-6 h-6 rounded-full border-2 border-gray-800 flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: user.color }}
                  title={user.name}
                >
                  {user.avatar}
                </div>
              ))}
              {users.length > 4 && (
                <div className="w-6 h-6 rounded-full bg-gray-600 border-2 border-gray-800 flex items-center justify-center text-xs font-bold text-white">
                  +{users.length - 4}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Editor area */}
      <div className="flex-1 flex">
        {/* Line numbers */}
        <div className="w-16 bg-gray-850 border-r border-gray-700 py-4 text-right pr-3 text-sm text-gray-400 font-mono select-none">
          {getLineNumbers().map((lineNum) => (
            <div key={lineNum} className="h-6 leading-6">
              {lineNum}
            </div>
          ))}
        </div>
        
        {/* Code editor */}
        <div className="flex-1 relative">
          <textarea
            ref={ref}
            value={content}
            onChange={handleContentChange}
            className="w-full h-full p-4 bg-transparent text-gray-100 font-mono text-sm resize-none outline-none leading-6"
            style={{ 
              lineHeight: '24px',
              tabSize: 2
            }}
            spellCheck={false}
            placeholder={`Start typing in ${file.name}...`}
          />
          
          {/* User cursors */}
          {users.filter(u => u.id !== currentUser?.id && u.cursor).map((user) => (
            <div
              key={user.id}
              className="absolute w-0.5 h-6 animate-pulse"
              style={{
                backgroundColor: user.color,
                left: `${64 + (user.cursor!.column * 8.4)}px`,
                top: `${16 + (user.cursor!.line - 1) * 24}px`,
              }}
            >
              <div 
                className="absolute -top-6 left-0 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap"
                style={{ backgroundColor: user.color }}
              >
                {user.name}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Typing indicators */}
      <div className="absolute bottom-4 right-4">
        {users.filter(u => u.isTyping && u.id !== currentUser?.id).map((user) => (
          <div
            key={user.id}
            className="flex items-center space-x-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5 mb-2"
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: user.color }}
            />
            <span className="text-xs text-white">{user.name} is typing...</span>
            <div className="flex space-x-0.5">
              <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});