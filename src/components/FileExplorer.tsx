import React, { useState } from 'react';
import { ChevronRight, ChevronDown, File, Folder, Plus, MoreHorizontal } from 'lucide-react';
import { FileItem } from '../types';
import { getLanguageIcon } from '../utils/fileIcons';

interface FileExplorerProps {
  files: FileItem[];
  activeFile: FileItem;
  onFileSelect: (file: FileItem) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({
  files,
  activeFile,
  onFileSelect
}) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const renderFileItem = (file: FileItem, level = 0) => {
    const isActive = activeFile.id === file.id;
    const isExpanded = expandedFolders.has(file.id);

    return (
      <div key={file.id}>
        <div
          className={`flex items-center space-x-2 px-3 py-1.5 cursor-pointer group transition-all duration-150 ${
            isActive 
              ? 'bg-blue-600/20 border-r-2 border-blue-500 text-blue-400' 
              : 'hover:bg-gray-700/50 text-gray-300'
          }`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => {
            if (file.type === 'folder') {
              toggleFolder(file.id);
            } else {
              onFileSelect(file);
            }
          }}
        >
          {file.type === 'folder' ? (
            <div className="flex items-center space-x-1">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
              <Folder className="w-4 h-4 text-blue-400" />
            </div>
          ) : (
            <div className="flex items-center space-x-1">
              <span className="text-lg w-4 flex justify-center">
                {getLanguageIcon(file.language)}
              </span>
            </div>
          )}
          
          <span className="flex-1 text-sm font-medium">{file.name}</span>
          
          {isActive && (
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" title="Currently editing" />
          )}
          
          <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-600 rounded">
            <MoreHorizontal className="w-3 h-3" />
          </button>
        </div>
        
        {file.type === 'folder' && isExpanded && file.children && (
          <div>
            {file.children.map(child => renderFileItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Explorer header */}
      <div className="p-3 border-b border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Explorer</h3>
          <button className="p-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="text-xs text-gray-500">
          {files.length} files • Real-time sync active
        </div>
      </div>
      
      {/* File tree */}
      <div className="flex-1 overflow-y-auto">
        {files.map(file => renderFileItem(file))}
      </div>
      
      {/* Explorer actions */}
      <div className="p-3 border-t border-gray-700">
        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center space-x-1 px-2 py-1.5 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors">
            <Plus className="w-3 h-3" />
            <span>New File</span>
          </button>
          <button className="flex items-center justify-center space-x-1 px-2 py-1.5 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors">
            <Folder className="w-3 h-3" />
            <span>New Folder</span>
          </button>
        </div>
      </div>
    </div>
  );
};