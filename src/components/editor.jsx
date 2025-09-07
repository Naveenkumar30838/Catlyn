import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ language = "java", theme = "vs-dark", value, onChange }) => {
  return (
    <div style={{ height: "90vh",minWidth:"50vw", border: "1px solid #ddd", borderRadius: "8px" }}>
      <Editor
        defaultLanguage={language}
        defaultValue={value || "// Start coding..."}
        theme={theme}
        onChange={(newValue) => onChange && onChange(newValue)}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />
    </div>
  );
};

export default CodeEditor;