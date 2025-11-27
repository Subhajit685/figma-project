import React, { useState, useEffect, useRef } from 'react';
import { cn } from '../lib/utils';

const EditableComponent = ({ initialValue, onSave, tag: Tag = 'div', className, placeholder = 'Double click to edit' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (onSave) {
      onSave(value);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      if (onSave) {
        onSave(value);
      }
    }
  };

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={cn("bg-transparent border border-gray-300 rounded px-1 w-full outline-none focus:ring-2 focus:ring-blue-500", className)}
      />
    );
  }

  return (
    <Tag
      onDoubleClick={handleDoubleClick}
      className={cn("cursor-pointer hover:bg-gray-100/10 rounded px-1 transition-colors", className)}
      title="Double click to edit"
    >
      {value || <span className="text-gray-400 italic">{placeholder}</span>}
    </Tag>
  );
};

export default EditableComponent;
