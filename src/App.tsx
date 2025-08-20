import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CodeEditor } from './components/CodeEditor';
import { VoiceControls } from './components/VoiceControls';
import { ChatPanel } from './components/ChatPanel';
import { OutputPanel } from './components/OutputPanel';
import { FileExplorer } from './components/FileExplorer';
import { UserList } from './components/UserList';
import { StatusBar } from './components/StatusBar';
import { useWebSocket } from './hooks/useWebSocket';
import { useUsers } from './hooks/useUsers';
import { User, FileItem, ChatMessage } from './types';

const SAMPLE_FILES: FileItem[] = [
  {
    id: '1',
    name: 'main.js',
    type: 'file',
    content: `// Welcome to CodeMate - Collaborative Coding Platform
// Start coding together in real-time!

function welcomeMessage() {
  console.log("Hello from CodeMate!");
  console.log("Real-time collaboration is now active");
}

// Try editing this code - your changes will be visible to all collaborators
const users = ["Alice", "Bob", "Charlie"];
users.forEach(user => {
  console.log(\`Welcome \${user} to our coding session!\`);
});

welcomeMessage();`,
    language: 'javascript'
  },
  {
    id: '2',
    name: 'utils.py',
    type: 'file',
    content: `# Python utilities for the project
# Collaborative editing in action!

def fibonacci(n):
    """Generate fibonacci sequence up to n terms"""
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    sequence = [0, 1]
    for i in range(2, n):
        sequence.append(sequence[i-1] + sequence[i-2])
    
    return sequence

def main():
    print("Fibonacci sequence (10 terms):")
    result = fibonacci(10)
    print(result)

if __name__ == "__main__":
    main()`,
    language: 'python'
  },
  {
    id: '3',
    name: 'styles.css',
    type: 'file',
    content: `/* Collaborative CSS editing */
/* All changes sync in real-time */

.collaborative-editor {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 20px;
  margin: 10px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.user-cursor {
  position: absolute;
  width: 2px;
  height: 20px;
  background-color: var(--user-color);
  animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.real-time-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #10b981;
  font-size: 12px;
  font-weight: 500;
}`,
    language: 'css'
  }
];

function App() {
  const [activeFile, setActiveFile] = useState<FileItem>(SAMPLE_FILES[0]);
  const [files] = useState<FileItem[]>(SAMPLE_FILES);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [chatVisible, setChatVisible] = useState(false);
  const [outputVisible, setOutputVisible] = useState(false);
  const [isVoiceConnected, setIsVoiceConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [output, setOutput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      user: { id: '1', name: 'Alice', color: '#3B82F6', avatar: 'A' },
      content: 'Welcome to CodeMate! Let\'s start coding together.',
      timestamp: new Date(Date.now() - 300000)
    },
    {
      id: '2',
      user: { id: '2', name: 'Bob', color: '#8B5CF6', avatar: 'B' },
      content: 'Great! I\'ve opened the main.js file. Ready to collaborate!',
      timestamp: new Date(Date.now() - 180000)
    }
  ]);

  const { isConnected, sendMessage } = useWebSocket('ws://localhost:8080');
  const { users, currentUser } = useUsers();
  const editorRef = useRef<any>(null);

  const handleCodeChange = (newCode: string) => {
    const updatedFile = { ...activeFile, content: newCode };
    setActiveFile(updatedFile);
    
    // Simulate sending changes to other users
    sendMessage({
      type: 'code-change',
      fileId: activeFile.id,
      content: newCode,
      userId: currentUser?.id
    });
  };

  const handleRunCode = () => {
    setOutputVisible(true);
    
    // Simulate code execution
    const language = activeFile.language;
    let simulatedOutput = '';
    
    if (language === 'javascript') {
      simulatedOutput = `> Running ${activeFile.name}
Hello from CodeMate!
Real-time collaboration is now active
Welcome Alice to our coding session!
Welcome Bob to our coding session!
Welcome Charlie to our coding session!

✅ Execution completed successfully`;
    } else if (language === 'python') {
      simulatedOutput = `> Running ${activeFile.name}
Fibonacci sequence (10 terms):
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

✅ Execution completed successfully`;
    } else {
      simulatedOutput = `> ${activeFile.name} processed
✅ No syntax errors found`;
    }
    
    setOutput(simulatedOutput);
  };

  const handleSendMessage = (content: string) => {
    if (!currentUser) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      user: currentUser,
      content,
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, newMessage]);
    
    sendMessage({
      type: 'chat-message',
      message: newMessage
    });
  };

  const toggleVoiceConnection = () => {
    setIsVoiceConnected(!isVoiceConnected);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="h-screen bg-gray-900 text-white flex flex-col overflow-hidden">
      <Header 
        isConnected={isConnected}
        onRunCode={handleRunCode}
        onToggleSidebar={() => setSidebarVisible(!sidebarVisible)}
        onToggleChat={() => setChatVisible(!chatVisible)}
        onToggleOutput={() => setOutputVisible(!outputVisible)}
        sidebarVisible={sidebarVisible}
        chatVisible={chatVisible}
        outputVisible={outputVisible}
      />
      
      <div className="flex flex-1 overflow-hidden">
        {sidebarVisible && (
          <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col">
            <div className="flex-1 overflow-hidden">
              <FileExplorer 
                files={files} 
                activeFile={activeFile} 
                onFileSelect={setActiveFile} 
              />
            </div>
            <div className="border-t border-gray-700">
              <UserList users={users} currentUser={currentUser} />
            </div>
          </div>
        )}
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 relative overflow-hidden">
            <CodeEditor
              ref={editorRef}
              file={activeFile}
              onChange={handleCodeChange}
              users={users}
              currentUser={currentUser}
            />
            
            <VoiceControls
              isConnected={isVoiceConnected}
              isMuted={isMuted}
              onToggleConnection={toggleVoiceConnection}
              onToggleMute={toggleMute}
              users={users.filter(u => u.voiceConnected)}
            />
          </div>
          
          {outputVisible && (
            <div className="h-64 border-t border-gray-700">
              <OutputPanel output={output} onClear={() => setOutput('')} />
            </div>
          )}
        </div>
        
        {chatVisible && (
          <div className="w-80 bg-gray-800 border-l border-gray-700">
            <ChatPanel 
              messages={chatMessages}
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
            />
          </div>
        )}
      </div>
      
      <StatusBar 
        isConnected={isConnected}
        activeFile={activeFile}
        userCount={users.length}
        language={activeFile.language}
      />
    </div>
  );
}

export default App;