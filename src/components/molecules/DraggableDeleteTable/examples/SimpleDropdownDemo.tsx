import React from "react";

// Simple Custom Dropdown Component
interface SimpleDropdownProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

const SimpleDropdown: React.FC<SimpleDropdownProps> = ({ 
  value, 
  options, 
  onChange, 
  placeholder = "Select...",
  label 
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {label && (
        <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '4px', color: '#666' }}>
          {label}: "{value}"
        </div>
      )}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        style={{
          border: '2px solid #007acc',
          borderRadius: '4px',
          padding: '8px 12px',
          backgroundColor: isOpen ? '#e6f3ff' : 'white',
          cursor: 'pointer',
          userSelect: 'none',
          minHeight: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: isOpen ? '0 2px 8px rgba(0,122,204,0.3)' : '0 1px 3px rgba(0,0,0,0.1)'
        }}
      >
        <span style={{ color: value ? '#333' : '#999' }}>
          {value || placeholder}
        </span>
        <span style={{ color: '#007acc', fontSize: '12px', fontWeight: 'bold' }}>
          {isOpen ? '▲' : '▼'}
        </span>
      </div>
      
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'white',
            border: '2px solid #007acc',
            borderTop: 'none',
            borderRadius: '0 0 4px 4px',
            zIndex: 1000,
            maxHeight: '200px',
            overflowY: 'auto',
            boxShadow: '0 4px 12px rgba(0,122,204,0.2)'
          }}
        >
          {options.map((option, index) => (
            <div
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                console.log('🎯 SimpleDropdown onChange:', option);
                onChange(option);
                setIsOpen(false);
              }}
              style={{
                padding: '8px 12px',
                cursor: 'pointer',
                backgroundColor: option === value ? '#007acc' : 'transparent',
                color: option === value ? 'white' : '#333',
                borderBottom: index < options.length - 1 ? '1px solid #eee' : 'none',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (option !== value) {
                  e.currentTarget.style.backgroundColor = '#f0f8ff';
                }
              }}
              onMouseLeave={(e) => {
                if (option !== value) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const SimpleDropdownDemo = () => {
  const [status, setStatus] = React.useState("Pending");
  const [priority, setPriority] = React.useState("Medium");
  const [category, setCategory] = React.useState("");
  const [renderCount, setRenderCount] = React.useState(0);

  React.useEffect(() => {
    setRenderCount(prev => prev + 1);
  });

  const handleStatusChange = (newValue: string) => {
    console.log('📊 Status changing from', status, 'to', newValue);
    setStatus(newValue);
  };

  const handlePriorityChange = (newValue: string) => {
    console.log('🎯 Priority changing from', priority, 'to', newValue);
    setPriority(newValue);
  };

  const handleCategoryChange = (newValue: string) => {
    console.log('📁 Category changing from', category, 'to', newValue);
    setCategory(newValue);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ 
        backgroundColor: '#f0f8ff', 
        padding: '16px', 
        borderRadius: '8px', 
        marginBottom: '24px',
        border: '2px solid #007acc'
      }}>
        <h1 style={{ margin: '0 0 8px 0', color: '#007acc' }}>🎨 Simple Dropdown Demo</h1>
        <p style={{ margin: '0', color: '#666' }}>
          Test the custom dropdown component with real-time state updates
        </p>
        <div style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
          Render count: {renderCount}
        </div>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '24px'
      }}>
        <div>
          <SimpleDropdown
            value={status}
            options={["To Do", "In Progress", "Pending", "Done", "Cancelled"]}
            onChange={handleStatusChange}
            placeholder="Choose status..."
            label="PROJECT STATUS"
          />
        </div>
        
        <div>
          <SimpleDropdown
            value={priority}
            options={["Low", "Medium", "High", "Critical"]}
            onChange={handlePriorityChange}
            placeholder="Choose priority..."
            label="TASK PRIORITY"
          />
        </div>
        
        <div>
          <SimpleDropdown
            value={category}
            options={["Bug", "Feature", "Enhancement", "Documentation", "Testing"]}
            onChange={handleCategoryChange}
            placeholder="Choose category..."
            label="ISSUE CATEGORY"
          />
        </div>
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        border: '2px solid #ddd', 
        borderRadius: '8px', 
        padding: '16px' 
      }}>
        <h3 style={{ margin: '0 0 12px 0', color: '#333' }}>📊 Current State</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 16px', fontSize: '14px' }}>
          <strong>Status:</strong> 
          <span style={{ 
            color: status ? '#007acc' : '#999',
            fontStyle: status ? 'normal' : 'italic'
          }}>
            {status || 'Not selected'}
          </span>
          
          <strong>Priority:</strong> 
          <span style={{ 
            color: priority ? '#007acc' : '#999',
            fontStyle: priority ? 'normal' : 'italic'
          }}>
            {priority || 'Not selected'}
          </span>
          
          <strong>Category:</strong> 
          <span style={{ 
            color: category ? '#007acc' : '#999',
            fontStyle: category ? 'normal' : 'italic'
          }}>
            {category || 'Not selected'}
          </span>
        </div>
      </div>

      <div style={{ 
        backgroundColor: '#fff3cd', 
        border: '1px solid #ffeaa7', 
        borderRadius: '4px', 
        padding: '12px', 
        marginTop: '20px',
        fontSize: '14px'
      }}>
        <strong>💡 Instructions:</strong>
        <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px' }}>
          <li>Click any dropdown to open it</li>
          <li>Select an option to see the state update immediately</li>
          <li>Check the browser console for onChange events</li>
          <li>Click outside to close dropdowns</li>
        </ul>
      </div>
    </div>
  );
};

export default SimpleDropdownDemo;
