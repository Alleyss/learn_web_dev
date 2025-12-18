"use client";

import { useRef, useState } from "react";

interface LivePreviewProps {
    code: string;
    type: string; // 'html' | 'css' | 'js'
}

export default function LivePreview({ code, type }: LivePreviewProps) {
    const iframeRef = useRef<HTMLIFrameElement>(null);

    const [isRunning, setIsRunning] = useState(false);

    const runCode = () => {
        setIsRunning(true);
        if (iframeRef.current) {
            const doc = iframeRef.current.contentDocument;
            if (!doc) return;

            doc.open();

            let content = "";
            if (type === 'html') {
                content = code;
            } else if (type === 'css') {
                content = `
                    <html>
                    <head><style>${code}</style></head>
                    <body>
                        <h1>CSS Preview</h1>
                        <div class="box">Box Model Test</div>
                        <p>Sample text to demonstrate styling.</p>
                        <button>Button</button>
                    </body>
                    </html>
                `;
            } else if (type === 'js') {
                content = `
                    <html>
                    <head>
                            <style>body { font-family: sans-serif; padding: 20px; }</style>
                    </head>
                    <body>
                        <h3>JS Console Output:</h3>
                        <div id="console" style="background: #f4f4f4; padding: 10px; border-radius: 5px; font-family: monospace; min-height: 50px;"></div>
                        <script>
                            const logDiv = document.getElementById('console');
                            window.console.log = function(...args) {
                                args.forEach(arg => {
                                    logDiv.innerHTML += '<div>' + arg + '</div>';
                                });
                            };
                            window.onerror = function(msg) {
                                    logDiv.innerHTML += '<div style="color:red">' + msg + '</div>';
                            };
                            try {
                                ${code}
                            } catch(e) {
                                console.error(e);
                            }
                        </script>
                    </body>
                    </html>
                `;
            }

            doc.write(content);
            doc.close();

            setTimeout(() => setIsRunning(false), 500);
        }
    };

    return (
        <div className="h-full bg-white rounded-xl overflow-hidden border border-border flex flex-col shadow-lg">
            <div className="bg-gray-100 text-gray-500 text-xs px-4 py-2 uppercase font-bold border-b tracking-wider flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span>Live Preview</span>
                    <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></span>
                </div>
                <button
                    onClick={runCode}
                    className="bg-primary text-white px-3 py-1 rounded text-[10px] hover:opacity-90 active:scale-95 transition flex items-center gap-1"
                >
                    ▶ Run Code
                </button>
            </div>
            <div className="flex-1 relative bg-white">
                <iframe
                    ref={iframeRef}
                    className="absolute inset-0 w-full h-full border-0"
                    sandbox="allow-scripts"
                />
            </div>
        </div>
    );
}
