import React from 'react';
import { useEditor } from '../context/EditorContext';
import {
    Smartphone, Tablet, Monitor,
    CornerUpLeft, CornerUpRight, Download, Box, Eye, EyeOff
} from 'lucide-react';
import { clsx } from 'clsx';

export const Toolbar: React.FC = () => {
    const { state, dispatch } = useEditor();

    const handleExportHTML = () => {
        const generateStyles = () => {
            let css = `
                #flow-designer-unit {
                    --flow-ink: #000000;
                    --flow-ink-muted: #4a4a4a;
                    --flow-bg: #ffffff;
                    --flow-border: #e0e0e0;
                    --flow-radius: 4px;
                    --flow-shadow: 0 4px 12px rgba(0,0,0,0.03);
                    --flow-font: 'Poppins', system-ui, -apple-system, sans-serif;
                    
                    font-family: var(--flow-font);
                    color: var(--flow-ink);
                    background-color: var(--flow-bg);
                    margin: 0 auto;
                    max-width: 820px;
                    min-height: 1160px;
                    position: relative;
                    padding: 0;
                    box-sizing: border-box;
                    line-height: 1.75;
                    overflow-x: hidden;
                    text-rendering: optimizeLegibility;
                    -webkit-font-smoothing: antialiased;
                }

                #flow-designer-unit * { 
                    box-sizing: border-box; 
                    -webkit-print-color-adjust: exact;
                }

                .flow-element { position: absolute; transition: none; }

                .flow-text { font-size: 19px; line-height: 1.75; white-space: pre-line; }
                
                .flow-button { 
                    display: flex; align-items: center; justify-content: center; 
                    text-decoration: none; font-weight: 800; cursor: pointer;
                    transition: all 0.2s ease;
                    border: 2px solid var(--flow-ink);
                    background: var(--flow-ink);
                    color: white;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    font-size: 14px;
                    padding: 12px 24px;
                }
                .flow-button:hover { background: white; color: var(--flow-ink); }
                
                .flow-image { object-fit: cover; border: 1px solid var(--flow-border); }
                
                .flow-quiz { 
                    background: white; border: 3px solid var(--flow-ink); 
                    border-radius: var(--flow-radius); padding: 3rem;
                    box-shadow: var(--flow-shadow);
                }

                .flow-section-header { font-weight: 900; letter-spacing: -0.01em; }

                @media print {
                    @page { margin: 0; size: A4; }
                    body { margin: 0; background: white; }
                    #flow-designer-unit {
                        background: white !important;
                        box-shadow: none !important;
                        max-width: 100% !important;
                        width: 100% !important;
                        min-height: auto;
                    }
                    .flow-button { 
                        border: 2px solid #000 !important; 
                        color: #000 !important; 
                        background: transparent !important; 
                    }
                    .flow-element { page-break-inside: avoid; position: absolute !important; }
                    .flow-quiz { border-width: 2px !important; }
                }

                @media (max-width: 820px) {
                    #flow-designer-unit {
                        width: 100% !important;
                        padding: 3rem 1.5rem;
                        height: auto !important;
                        min-height: 100vh;
                    }
                    .flow-element {
                        position: relative !important;
                        top: auto !important;
                        left: auto !important;
                        width: 100% !important;
                        margin-bottom: 3.5rem !important;
                    }
                }
            `;

            state.elements.forEach(el => {
                const s = el.style;
                css += `
                .el-${el.id} {
                    width: ${typeof s.width === 'number' ? s.width + 'px' : s.width};
                    height: ${typeof s.height === 'number' ? s.height + 'px' : s.height};
                    top: ${typeof s.top === 'number' ? s.top + 'px' : s.top};
                    left: ${typeof s.left === 'number' ? s.left + 'px' : s.left};
                    z-index: ${s.zIndex || 1};
                    background-color: ${s.backgroundColor || 'transparent'};
                    color: ${s.color || 'inherit'};
                    border-radius: ${typeof s.borderRadius === 'number' ? s.borderRadius + 'px' : (s.borderRadius || '0')};
                    font-size: ${typeof s.fontSize === 'number' ? s.fontSize + 'px' : s.fontSize};
                    font-weight: ${s.fontWeight || 400};
                    text-align: ${s.textAlign || 'left'};
                    border: ${s.borderWidth ? `${s.borderWidth}px solid ${s.borderColor}` : 'none'};
                }`;
            });
            return css;
        };

        const generateContent = () => {
            return state.elements.map(el => {
                const baseClass = `flow-element el-${el.id}`;
                const isHeading = el.type === 'text' && (Number(el.style.fontSize) || 0) > 24;

                switch (el.type) {
                    case 'text':
                        return isHeading
                            ? `<header class="${baseClass} flow-section-header">${el.content}</header>`
                            : `<article class="${baseClass} flow-text">${el.content}</article>`;
                    case 'button':
                        return `<a href="#" class="${baseClass} flow-button" role="button">${el.content}</a>`;
                    case 'image':
                        return `<img src="${el.content}" class="${baseClass} flow-image" alt="Instructional figure for academic study" />`;
                    case 'video':
                        const vidId = el.settings?.videoId || 'dQw4w9WgXcQ';
                        return `<div class="${baseClass}"><iframe width="100%" height="100%" src="https://www.youtube.com/embed/${vidId}" frameborder="0" allowfullscreen title="Educational Video Content"></iframe></div>`;
                    case 'container':
                        return `<section class="${baseClass}"></section>`;
                    case 'divider':
                        return `<hr class="${baseClass}" aria-hidden="true" style="border: none; border-top: 2px solid var(--flow-ink);" />`;
                    case 'quiz':
                        return `<aside class="${baseClass} flow-quiz">
                                    <div style="font-size: 12px; font-weight: 900; color: var(--flow-ink); text-transform: uppercase; margin-bottom: 1.5rem; border-bottom: 2px solid var(--flow-ink); padding-bottom: 0.5rem; letter-spacing: 0.2em;">Learning Assessment</div>
                                    <div style="font-size: 20px; font-weight: 700; color: var(--flow-ink); line-height: 1.4;">${el.content}</div>
                                    <div style="margin-top: 2.5rem; height: 2px; background: var(--flow-ink); width: 60px;"></div>
                                </aside>`;
                    default:
                        return `<div class="${baseClass}">${el.content || ''}</div>`;
                }
            }).join('\n');
        };

        const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Academic Course Module | FlowDesigner</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>${generateStyles()}</style>
</head>
<body>
    <div id="flow-designer-unit">
        <main role="main">
            ${generateContent()}
        </main>
    </div>
</body>
</html>`;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'academic-course-module.html';
        link.click();
    };

    return (
        <div className="h-16 bg-white border-b border-flow-border flex items-center justify-between px-8 z-[100] sticky top-0 font-poppins shadow-sm">
            {/* Branding */}
            <div className="flex items-center space-x-10">
                <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => window.location.reload()}>
                    <div className="w-9 h-9 bg-flow-ink rounded-lg flex items-center justify-center text-white shadow-lg group-hover:rotate-3 transition-transform">
                        <Box size={20} fill="white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-black text-flow-ink uppercase tracking-widest leading-none">FlowDesigner</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Academic Edition 1.1</span>
                    </div>
                </div>

                <div className="h-6 w-px bg-flow-border" />

                <div className="flex items-center space-x-1.5">
                    <button
                        onClick={() => dispatch({ type: 'UNDO' })}
                        disabled={state.historyIndex <= 0}
                        className="p-2 text-slate-400 hover:text-flow-ink hover:bg-slate-50 rounded-lg disabled:opacity-10 transition-colors"
                        title="Undo (Ctrl+Z)"
                    >
                        <CornerUpLeft size={16} />
                    </button>
                    <button
                        onClick={() => dispatch({ type: 'REDO' })}
                        disabled={state.historyIndex >= state.history.length - 1}
                        className="p-2 text-slate-400 hover:text-flow-ink hover:bg-slate-50 rounded-lg disabled:opacity-10 transition-colors"
                        title="Redo (Ctrl+Y)"
                    >
                        <CornerUpRight size={16} />
                    </button>
                </div>
            </div>

            <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-flow-border">
                <button
                    onClick={() => dispatch({ type: 'SET_DEVICE', payload: 'desktop' })}
                    className={clsx(
                        "flex items-center space-x-2 px-6 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all",
                        state.device === 'desktop' ? "bg-white text-flow-ink shadow-sm border border-flow-border/10" : "text-slate-400"
                    )}
                >
                    <Monitor size={14} />
                    <span>Teaching Canvas</span>
                </button>
                <button
                    onClick={() => dispatch({ type: 'SET_DEVICE', payload: 'tablet' })}
                    className={clsx(
                        "flex items-center space-x-2 px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all",
                        state.device === 'tablet' ? "bg-white text-flow-ink shadow-sm" : "text-slate-400"
                    )}
                >
                    <Tablet size={14} />
                    <span>Student Tablet</span>
                </button>
                <button
                    onClick={() => dispatch({ type: 'SET_DEVICE', payload: 'mobile' })}
                    className={clsx(
                        "flex items-center space-x-2 px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all",
                        state.device === 'mobile' ? "bg-white text-flow-ink shadow-sm" : "text-slate-400"
                    )}
                >
                    <Smartphone size={14} />
                    <span>Student Mobile</span>
                </button>
            </div>

            <div className="flex items-center space-x-4">
                <button
                    onClick={() => dispatch({ type: 'TOGGLE_PREVIEW' })}
                    className={clsx(
                        "p-2.5 rounded-lg border transition-all",
                        state.previewMode ? "bg-flow-ink text-white border-flow-ink shadow-lg" : "bg-white text-slate-400 border-flow-border hover:border-flow-ink/30"
                    )}
                    title="Student View"
                >
                    {state.previewMode ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

                <div className="h-6 w-px bg-flow-border" />

                <button
                    onClick={handleExportHTML}
                    className="flex items-center space-x-3 px-8 py-2.5 bg-flow-ink text-white rounded-lg font-bold text-[11px] uppercase tracking-widest shadow-lg hover:bg-slate-900 transition-all active:scale-95"
                >
                    <Download size={14} strokeWidth={3} />
                    <span>Prepare Course PDF</span>
                </button>
            </div>
        </div>
    );
};
