export const getLanguageIcon = (language?: string): string => {
  const icons: Record<string, string> = {
    javascript: '📜',
    typescript: '📘',
    python: '🐍',
    java: '☕',
    cpp: '⚙️',
    c: '⚙️',
    csharp: '🔷',
    php: '🐘',
    ruby: '💎',
    go: '🐹',
    rust: '🦀',
    swift: '🍎',
    kotlin: '🎯',
    scala: '⚡',
    html: '🌐',
    css: '🎨',
    json: '📋',
    xml: '📄',
    markdown: '📝',
    yaml: '⚙️',
    dockerfile: '🐳',
    shell: '🐚',
    sql: '🗄️',
    react: '⚛️',
    vue: '💚',
    angular: '🅰️',
    nodejs: '🟢',
    default: '📄'
  };

  return icons[language || 'default'] || icons.default;
};