import React, { useState, useEffect, useRef } from 'react';

const Terminal = () => {
  const [typedText, setTypedText] = useState('');
  const [history, setHistory] = useState([]);
  const consoleRef = useRef(null);

  const sessions = [
    {
      command: 'cat contact_details.sh',
      output: 'Email: divitha.2005@gmail.com\nLinkedIn: in/gondu-divitha-b9733331\nStatus: Seeking SDE & AI Internships (2026/2027)'
    },
    {
      command: 'java -version',
      output: 'openjdk version "17.0.8" 2023-07-18\nOpenJDK Runtime Environment (build 17.0.8+7-LTS)\nOpenJDK 64-Bit Server VM (build 17.0.8+7-LTS, mixed mode)'
    },
    {
      command: 'python3 -c "import torch; print(torch.__version__)"',
      output: '2.1.0+cpu'
    }
  ];

  useEffect(() => {
    let sessionIndex = 0;
    let isMounted = true;

    const runSession = () => {
      if (!isMounted) return;
      if (sessionIndex >= sessions.length) {
        sessionIndex = 0;
      }

      const session = sessions[sessionIndex];
      const cmd = session.command;
      let charIndex = 0;
      setTypedText('');

      const typeChar = () => {
        if (!isMounted) return;
        if (charIndex < cmd.length) {
          setTypedText(prev => prev + cmd.charAt(charIndex));
          charIndex++;
          setTimeout(typeChar, 70);
        } else {
          // Finished typing command, show output after short delay
          setTimeout(() => {
            if (!isMounted) return;
            setHistory(prev => [
              ...prev,
              { type: 'command', text: cmd },
              { type: 'output', text: session.output }
            ]);
            setTypedText('');
            sessionIndex++;
            
            // Wait before starting next command session
            setTimeout(runSession, 3000);
          }, 600);
        }
      };

      // Wait before starting to type
      setTimeout(typeChar, 1000);
    };

    runSession();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    // Scroll terminal scroll area to bottom internally, without affecting main window scroll
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [history, typedText]);

  return (
    <div className="glass-panel rounded-2xl border border-white/5 shadow-2xl overflow-hidden font-mono flex flex-col min-h-[340px] text-left">
      {/* Terminal Title Bar */}
      <div className="bg-slate-900/60 border-b border-white/5 px-4 py-3 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
        <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
        <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
        <span className="text-xs text-slate-500 ml-auto font-sans font-medium">divitha@vit-desktop:~</span>
      </div>

      {/* Terminal Console Screen */}
      <div ref={consoleRef} className="p-5 flex-grow overflow-y-auto text-xs text-slate-200 space-y-4 max-h-[300px]">
        {/* Neofetch component */}
        <div className="flex gap-4 items-center bg-slate-950/20 border border-white/5 p-4 rounded-lg">
          <div className="text-indigo-400 font-bold leading-normal white-space-pre hidden sm:block">
            {`  /\\_/\\ \n ( o.o )\n  > ^ <`}
          </div>
          <div className="space-y-1">
            <p><span className="text-cyan-400 font-semibold">User</span>: Gondu Divitha</p>
            <p><span className="text-cyan-400 font-semibold">Role</span>: Software & AI Engineer</p>
            <p><span className="text-cyan-400 font-semibold">Dept</span>: Software Engineering, VIT</p>
            <p><span className="text-cyan-400 font-semibold">Year</span>: 4th Year (Integrated M.Tech)</p>
            <p><span className="text-cyan-400 font-semibold">Stack</span>: Java, Python, SQL, JS</p>
          </div>
        </div>

        {/* History of outputs */}
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            {item.type === 'command' ? (
              <p>
                <span className="text-cyan-400 font-semibold">divitha@vit:~$</span>{' '}
                <span className="text-white font-medium">{item.text}</span>
              </p>
            ) : (
              <pre className="text-slate-400 whitespace-pre-wrap pl-4 leading-relaxed font-sans">{item.text}</pre>
            )}
          </div>
        ))}

        {/* Current typing line */}
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-semibold">divitha@vit:~$</span>
          <span className="text-white font-medium">{typedText}</span>
          <span className="w-1.5 h-4 bg-cyan-400 animate-pulse"></span>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
