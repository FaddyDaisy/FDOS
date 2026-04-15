import React, { useState, useRef, useEffect } from 'react';

const InteractiveLink = ({ href, children }) => (
  <a className="link" href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const HighlightText = ({ text }) => (
  <span className="highlight">{text}</span>
);

const TypewriterNode = ({ content, delay }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), (delay || 0) * 1000);
    return () => clearTimeout(t);
  }, [delay]);
  return visible ? <>{content}</> : null;
};

const TypewriterText = ({ text, delay }) => {
  const [content, setContent] = useState('');
  useEffect(() => {
    let t;
    const type = () => {
      let i = 0;
      const interval = setInterval(() => {
        setContent(text.substring(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 20);
    };
    if (delay) t = setTimeout(type, delay * 1000);
    else type();
    return () => clearTimeout(t);
  }, [text, delay]);
  return <>{content}</>;
};

const initialOutput = [
  { type: 'sys', text: 'INIT SYSTEM: SUCCESS', delay: 0 },
  { type: 'sys', text: 'LOADING MODULES [3D, AUDIO, CORE]: SUCCESS', delay: 0.2 },
  { type: 'sys', text: 'SYSTEM READY.', delay: 0.4 },
  { type: 'text', content: <>Welcome to FaddyDaisy OS v1.0.0</>, delay: 0.6 },
  { type: 'text', content: <>Type <HighlightText text="help" /> to see available commands.</>, delay: 0.8 }
];

export default function Terminal() {
  const [history, setHistory] = useState(initialOutput);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const executePredefined = (cmd) => {
    setInput('');
    handleCommand(cmd);
  }

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim();
    const lowerCmd = trimmed.toLowerCase();
    
    setHistory((prev) => [...prev, { type: 'cmd', content: <><span className="prompt-text">[FaddyDaisy@system ~]$</span> {cmd}</> }]);
    
    if (!lowerCmd) return;

    let response = [];
    
    switch(lowerCmd) {
      case 'help':
        response = [
          { type: 'text', content: <><span onClick={() => executePredefined('help')} className="link highlight" style={{cursor: 'pointer'}}>help</span>      - Show this message</> },
          { type: 'text', content: <><span onClick={() => executePredefined('about')} className="link highlight" style={{cursor: 'pointer'}}>about</span>     - Bio and Skills</> },
          { type: 'text', content: <><span onClick={() => executePredefined('contacts')} className="link highlight" style={{cursor: 'pointer'}}>contacts</span>  - How to reach me</> },
          { type: 'text', content: <><span onClick={() => executePredefined('portfolio')} className="link highlight" style={{cursor: 'pointer'}}>portfolio</span> - Link to my ArtStation</> },
          { type: 'text', content: <><span onClick={() => executePredefined('clear')} className="link highlight" style={{cursor: 'pointer'}}>clear</span>     - Clear terminal</> }
        ];
        break;
      case 'about':
        response = [
          { type: 'text', content: <>Hello! I am <HighlightText text="FaddyDaisy" />.</> },
          { type: 'text', content: <>I am a 3D Artist, Musician, and Programmer.</> },
          { type: 'sys', text: '-- SKILL STACK --' },
          { type: 'text', content: <>&#62; <HighlightText text="Blender" /></> },
          { type: 'text', content: <>&#62; <HighlightText text="Unity" /></> },
          { type: 'text', content: <>&#62; <HighlightText text="Clip Studio Paint" /></> },
        ];
        break;
      case 'contacts':
        response = [
          { type: 'text', content: <>Telegram : <InteractiveLink href="https://t.me/faddydaisy">@faddydaisy</InteractiveLink></> },
          { type: 'text', content: <>Discord  : <HighlightText text="@faddydaisy" /></> },
          { type: 'text', content: <>Email    : <InteractiveLink href="mailto:kasyanovdanya55@gmail.com">kasyanovdanya55@gmail.com</InteractiveLink></> }
        ];
        break;
      case 'portfolio':
        response = [
          { type: 'sys', text: 'Opening secure connection to ArtStation...' },
          { type: 'text', content: <>Check out my work here: <InteractiveLink href="https://www.artstation.com/danieluchiha6">ArtStation (danieluchiha6)</InteractiveLink></> }
        ];
        break;
      case 'clear':
        setHistory([]);
        return;
      case '42':
        response = [
          { type: 'sys', text: 'DEEP THOUGHT SUPRA-COMPUTER GALAXY INITIATED...' },
          { type: 'sys', text: 'CALCULATING THE ANSWER TO THE ULTIMATE QUESTION OF LIFE, THE UNIVERSE, AND EVERYTHING...' },
          { type: 'text', content: <><br/>The answer is... <span className="highlight" style={{fontSize: '1.2rem', textShadow: '0 0 10px var(--secondary-color)'}}>42</span><br/><br/></> },
          { type: 'sys', text: '* How many roads must a man walk down? *' }
        ];
        break;
      default:
        response = [{ type: 'sys', text: `Command not found: ${trimmed}. Type 'help' for available commands.` }];
    }
    
    const animatedResponse = response.map((item, i) => ({ ...item, delay: i * 0.15 }));
    setHistory((prev) => [...prev, ...animatedResponse]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="terminal-container crt" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-header">
        <span className="terminal-title">FaddyDaisy OS Terminal</span>
        <span style={{ color: 'var(--secondary-color)', fontSize: '0.8rem' }}>Sys: ON</span>
      </div>
      <div className="terminal-body">
        {history.map((line, idx) => (
          <div 
            key={idx} 
            className={`output-line ${line.type === 'sys' ? 'sys-info' : ''}`}
          >
            {line.text ? (
               <TypewriterText text={line.text} delay={line.delay} />
            ) : (
               <TypewriterNode content={line.content} delay={line.delay} />
            )}
          </div>
        ))}
        <div className="prompt-line">
          <span className="prompt-text">[FaddyDaisy@system ~]$</span>
          <input 
            ref={inputRef}
            type="text" 
            className="input-field" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck="false"
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
