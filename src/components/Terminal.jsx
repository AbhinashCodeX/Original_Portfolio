import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TermIcon, Play, RefreshCw, Layers, CheckCircle } from 'lucide-react';
import './Terminal.css';

export default function Terminal() {
  const [terminalLines, setTerminalLines] = useState([
    'abhinash@portfolio:~$ _',
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const terminalEndRef = useRef(null);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLines]);

  const runCode = () => {
    if (isRunning) return;
    setIsRunning(true);
    setTerminalLines(['abhinash@portfolio:~$ javac DeveloperProfileController.java']);

    const steps = [
      { text: '[INFO] Compiling sources in target/classes...', delay: 600 },
      { text: '[INFO] Compilation successful! Running package JAR...', delay: 1200 },
      { text: 'abhinash@portfolio:~$ java -jar portfolio-backend-1.0.0.jar', delay: 1800 },
      { text: '  .   ____          _            __ _ _', delay: 2300 },
      { text: ' /\\\\ / ___\'_ __ _ _(_)_ __  __ _ \\ \\ \\ \\', delay: 2400 },
      { text: '( ( )\\___ | \'_ | \'_| | \'_ \\/ _` | \\ \\ \\ \\', delay: 2500 },
      { text: ' \\\\/  ___)| |_)| | | | | || (_| |  ) ) ) )', delay: 2600 },
      { text: '  \'  |____| .__|_| |_|_| |_|\\__, | / / / /', delay: 2700 },
      { text: ' =========|_|==============|___/=/_/_/_/', delay: 2800 },
      { text: ' :: Spring Boot ::                (v3.2.5)', delay: 2950 },
      { text: '', delay: 3000 },
      { text: '2026-06-11 13:00:01.123 INFO  Starting Application on PORT 8080...', delay: 3200 },
      { text: '2026-06-11 13:00:02.456 INFO  Initializing Tomcat engine: Apache Tomcat/10.1.19', delay: 3450 },
      { text: '2026-06-11 13:00:03.109 INFO  Spring Boot Tomcat engine initialized on port 8080', delay: 3700 },
      { text: '2026-06-11 13:00:03.555 INFO  HikariPool-1 - Starting connection validation...', delay: 3900 },
      { text: '2026-06-11 13:00:03.882 INFO  HikariPool-1 - Connection pool setup successfully [PostgreSQL]', delay: 4100 },
      { text: '2026-06-11 13:00:04.112 INFO  Routes mapped: GET /api/v1/developer/skills', delay: 4300 },
      { text: '2026-06-11 13:00:04.114 INFO  Routes mapped: POST /api/v1/developer/connect', delay: 4400 },
      { text: '2026-06-11 13:00:04.341 INFO  Application started successfully in 3.218 seconds!', delay: 4700 },
      { text: 'abhinash@portfolio:~$ curl -X POST http://localhost:8080/api/v1/developer/connect', delay: 5200 },
      { text: '>> Response Status: 200 OK', delay: 5600 },
      { text: '>> Body: "Let\'s build something awesome together! - Abhinash Panigrahi"', delay: 6000 },
      { text: 'abhinash@portfolio:~$ _', delay: 6500 }
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        setTerminalLines((prev) => {
          // Remove the pulsing cursor if it's there
          const filtered = prev.filter(line => line !== 'abhinash@portfolio:~$ _' && line !== 'abhinash@portfolio:~$');
          return [...filtered, step.text];
        });
        if (step.text === 'abhinash@portfolio:~$ _') {
          setIsRunning(false);
        }
      }, step.delay);
    });
  };

  const resetTerminal = () => {
    if (isRunning) return;
    setTerminalLines(['abhinash@portfolio:~$ _']);
  };

  return (
    <section id="terminal" className="terminal-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header animate-slide-up">
          <h2>Interactive <span className="gradient-text">IDE Terminal</span></h2>
          <p>Peek behind the scenes. Run my mock Spring Boot application directly from this interactive panel.</p>
        </div>

        {/* IDE Layout Frame */}
        <div className="ide-window glass animate-slide-up">
          {/* Header Bar */}
          <div className="ide-header">
            <div className="ide-dots">
              <span className="dot dot-close"></span>
              <span className="dot dot-minimize"></span>
              <span className="dot dot-maximize"></span>
            </div>
            <div className="ide-tabs">
              <div className="ide-tab active">
                <span className="tab-icon">☕</span>
                <span>DeveloperProfileController.java</span>
              </div>
            </div>
            <div className="ide-controls">
              <button 
                onClick={runCode} 
                disabled={isRunning} 
                className={`ide-btn btn-run ${isRunning ? 'disabled' : ''}`}
                title="Run Spring Boot Application"
              >
                <Play size={14} />
                <span>{isRunning ? 'Running...' : 'Run Code'}</span>
              </button>
              <button 
                onClick={resetTerminal} 
                disabled={isRunning} 
                className="ide-btn btn-reset"
                title="Clear Terminal Output"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>

          {/* IDE Panels */}
          <div className="ide-body">
            {/* Editor Code Panel */}
            <div className="editor-panel">
              <div className="line-numbers">
                {Array.from({ length: 19 }, (_, i) => (
                  <span key={i + 1}>{i + 1}</span>
                ))}
              </div>
              <pre className="code-content">
                <code>
<span className="keyword">@RestController</span>
<span className="keyword">@RequestMapping</span>(<span className="string">"/api/v1/developer"</span>)
<span className="keyword">public class</span> <span className="class-name">DeveloperProfileController</span> &#123;

    <span className="keyword">@Autowired</span>
    <span className="keyword">private</span> <span className="class-name">DeveloperService</span> <span className="variable">developerService</span>;

    <span className="keyword">@GetMapping</span>(<span className="string">"/skills"</span>)
    <span className="keyword">public</span> <span className="class-name">List</span>&lt;<span className="class-name">String</span>&gt; <span className="method">getSkills</span>() &#123;
        <span className="keyword">return</span> <span className="class-name">List</span>.<span className="method">of</span>(
            <span className="string">"Java"</span>, <span className="string">"Spring Boot"</span>, <span className="string">"React"</span>, <span className="string">"PostgreSQL"</span>
        );
    &#125;

    <span className="keyword">@PostMapping</span>(<span className="string">"/connect"</span>)
    <span className="keyword">public</span> <span className="class-name">ResponseEntity</span>&lt;<span className="class-name">String</span>&gt; <span className="method">connect</span>() &#123;
        <span className="keyword">return</span> <span className="class-name">ResponseEntity</span>.<span className="method">ok</span>(
            <span className="string">"Let's build something awesome together!"</span>
        );
    &#125;
&#125;
                </code>
              </pre>
            </div>

            {/* Terminal Console Panel */}
            <div className="terminal-panel">
              <div className="terminal-panel-header">
                <TermIcon size={14} className="term-icon" />
                <span>Console Output</span>
                {isRunning && <span className="running-dot"></span>}
              </div>
              <div className="terminal-console">
                {terminalLines.map((line, idx) => (
                  <div key={idx} className={`console-line ${line.startsWith('[INFO]') ? 'log-info' : line.startsWith('>>') ? 'log-success' : line.includes('java -jar') || line.includes('javac') ? 'log-cmd' : ''}`}>
                    {line}
                  </div>
                ))}
                <div ref={terminalEndRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
