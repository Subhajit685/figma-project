import React, { useState, useRef, useEffect } from 'react';

const EditableText = ({ 
  initialText, 
  onSave, 
  className = '', 
  inputClassName = '',
  as: Component = 'p',
  placeholder = 'Click to edit...'
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(initialText);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (onSave) {
      onSave(text);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      setText(initialText);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`bg-white/10 border-2 border-white/50 rounded px-2 outline-none ${inputClassName}`}
        placeholder={placeholder}
      />
    );
  }

  return (
    <Component 
      onDoubleClick={handleDoubleClick}
      className={`cursor-pointer hover:opacity-80 transition-opacity ${className}`}
      title="Double-click to edit"
    >
      {text || placeholder}
    </Component>
  );
};

export default EditableText;
