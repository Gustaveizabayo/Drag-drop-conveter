import React, { useRef } from 'react';
import { useEditor } from '../context/EditorContext';
import { DraggableElement } from './DraggableElement';
import type { ElementType } from '../types/dnd';
import { clsx } from 'clsx';
import { Plus, Layout, Trash2 } from 'lucide-react';

export const Canvas: React.FC = () => {
    const { state, dispatch } = useEditor();
    const canvasRef = useRef<HTMLDivElement>(null);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const typeOrId = e.dataTransfer.getData('application/react-dnd-type');
        const isSection = e.dataTransfer.getData('application/is-section') === 'true';

        if (typeOrId && canvasRef.current) {
            const rect = canvasRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (isSection) {
                dispatch({
                    type: 'ADD_SECTION',
                    payload: { templateId: typeOrId, x, y }
                });
            } else {
                dispatch({
                    type: 'ADD_ELEMENT',
                    payload: { type: typeOrId as ElementType, x, y }
                });
            }
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    };

    const handleBackgroundClick = () => {
        if (state.previewMode) return;
        dispatch({ type: 'SELECT_ELEMENT', payload: null });
    };

    // Realistic resume dimensions
    const deviceStyles = {
        desktop: { width: '820px', margin: '60px auto', minHeight: '1160px' }, // A4ish Ratio
        tablet: { width: '768px', margin: '40px auto', minHeight: '1024px' },
        mobile: { width: '375px', margin: '40px auto', minHeight: '812px' },
    };

    return (
        <div className="flex-1 p-16 bg-flow-bg overflow-auto flex items-start justify-center min-h-screen font-poppins scrollbar-hide">
            <div
                ref={canvasRef}
                className={clsx(
                    "bg-white relative transition-all duration-500 shadow-flow-xl rounded-[1px] origin-top",
                    state.previewMode ? "shadow-[0_40px_100px_rgba(0,0,0,0.08)]" : "border border-flow-border"
                )}
                style={deviceStyles[state.device]}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={handleBackgroundClick}
                id="editor-canvas"
            >
                {/* Academic Dot Grid */}
                {!state.previewMode && (
                    <div className="absolute inset-0 pointer-events-none opacity-[0.2]"
                        style={{
                            backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
                            backgroundSize: '20px 20px'
                        }}
                    />
                )}

                {state.elements.map(el => (
                    <DraggableElement key={el.id} element={el} />
                ))}

                {state.elements.length === 0 && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-12 text-center">
                        <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-lg flex items-center justify-center mb-8 animate-pulse border border-slate-100">
                            <Plus size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-flow-ink uppercase tracking-widest">Teaching Canvas</h2>
                        <p className="text-sm text-slate-400 mt-2 max-w-[340px] font-medium leading-relaxed">Prepare lessons, structured modules, and academic activities for institutional distribution.</p>

                        <div className="mt-12 flex space-x-4 pointer-events-auto">
                            <button
                                onClick={() => dispatch({ type: 'APPLY_FULL_TEMPLATE', payload: 'syllabus' })}
                                className="flex items-center space-x-3 px-8 py-3 bg-white border border-flow-ink rounded-lg text-[11px] font-bold text-flow-ink uppercase tracking-[0.2em] hover:bg-flow-bg transition-all shadow-sm"
                            >
                                <Layout size={14} />
                                <span>Load Unit Template</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Quick Actions Footer (Floating) */}
            {!state.previewMode && state.elements.length > 0 && (
                <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-4 bg-white/90 backdrop-blur-xl border border-flow-border px-8 py-4 rounded-xl shadow-flow-xl z-[1000] animate-pop-in">
                    <button
                        onClick={() => dispatch({ type: 'CLEAR_CANVAS' })}
                        className="p-2 text-slate-400 hover:text-black transition-colors"
                        title="Reset Canvas"
                    >
                        <Trash2 size={18} />
                    </button>
                    <div className="h-4 w-px bg-slate-200" />
                    <button
                        onClick={() => dispatch({ type: 'UNDO' })}
                        className="flex items-center space-x-2 text-slate-400 hover:text-black transition-colors disabled:opacity-20 translate-y-[1px]"
                        disabled={state.historyIndex <= 0}
                    >
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Undo</span>
                    </button>
                    <button
                        onClick={() => dispatch({ type: 'REDO' })}
                        className="flex items-center space-x-2 text-slate-400 hover:text-black transition-colors disabled:opacity-20 translate-y-[1px]"
                        disabled={state.historyIndex >= state.history.length - 1}
                    >
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Redo</span>
                    </button>
                </div>
            )}
        </div>
    );
};
