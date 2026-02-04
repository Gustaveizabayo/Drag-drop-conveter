import React, { useRef, useState } from 'react';
import { useEditor } from '../context/EditorContext';
import type { EditorElement } from '../types/dnd';
import { clsx } from 'clsx';
import { Trash2, Copy, Move, CheckCircle2, Edit3, Layout } from 'lucide-react';

interface DraggableElementProps {
    element: EditorElement;
}

export const DraggableElement: React.FC<DraggableElementProps> = ({ element }) => {
    const { state, dispatch } = useEditor();
    const isSelected = state.selectedElementId === element.id;
    const elementRef = useRef<HTMLDivElement>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [showContextMenu, setShowContextMenu] = useState(false);

    const handleChange = (key: string, value: any) => {
        dispatch({
            type: 'UPDATE_ELEMENT',
            payload: {
                id: element.id,
                updates: {
                    style: {
                        ...element.style,
                        [key]: value
                    }
                }
            }
        });
    };

    // Grid Snap Toggle - Could be in state later
    const SNAP_GRID = 10;

    const handleMouseDown = (e: React.MouseEvent) => {
        if (isEditing || isResizing || state.previewMode) return;

        e.stopPropagation();
        dispatch({ type: 'SELECT_ELEMENT', payload: element.id });
        setShowContextMenu(false);

        const startX = e.clientX;
        const startY = e.clientY;
        const startLeft = Number(element.style.left) || 0;
        const startTop = Number(element.style.top) || 0;

        let hasMoved = false;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const dx = moveEvent.clientX - startX;
            const dy = moveEvent.clientY - startY;

            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) hasMoved = true;

            if (hasMoved) {
                let newLeft = startLeft + dx;
                let newTop = startTop + dy;

                // Grid Snapping
                newLeft = Math.round(newLeft / SNAP_GRID) * SNAP_GRID;
                newTop = Math.round(newTop / SNAP_GRID) * SNAP_GRID;

                dispatch({
                    type: 'UPDATE_ELEMENT',
                    payload: {
                        id: element.id,
                        updates: {
                            style: {
                                ...element.style,
                                left: newLeft,
                                top: newTop,
                            }
                        }
                    }
                });
            }
        };

        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleResizeStart = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setIsResizing(true);

        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = elementRef.current?.offsetWidth || 0;
        const startHeight = elementRef.current?.offsetHeight || 0;

        const handleResizeMove = (moveEvent: MouseEvent) => {
            const dw = moveEvent.clientX - startX;
            const dh = moveEvent.clientY - startY;

            let newWidth = Math.max(20, startWidth + dw);
            let newHeight = Math.max(20, startHeight + dh);

            // Grid Snapping for Resize
            newWidth = Math.round(newWidth / SNAP_GRID) * SNAP_GRID;
            newHeight = Math.round(newHeight / SNAP_GRID) * SNAP_GRID;

            dispatch({
                type: 'UPDATE_ELEMENT',
                payload: {
                    id: element.id,
                    updates: {
                        style: {
                            ...element.style,
                            width: newWidth,
                            height: newHeight,
                        }
                    }
                }
            });
        };

        const handleResizeEnd = () => {
            setIsResizing(false);
            window.removeEventListener('mousemove', handleResizeMove);
            window.removeEventListener('mouseup', handleResizeEnd);
        };

        window.addEventListener('mousemove', handleResizeMove);
        window.addEventListener('mouseup', handleResizeEnd);
    };

    const handleContextMenu = (e: React.MouseEvent) => {
        if (state.previewMode) return;
        e.preventDefault();
        e.stopPropagation();
        dispatch({ type: 'SELECT_ELEMENT', payload: element.id });
        setShowContextMenu(true);
    };

    const handleDuplicate = () => {
        dispatch({ type: 'DUPLICATE_ELEMENT', payload: element.id });
        setShowContextMenu(false);
    };

    const handleDelete = () => {
        dispatch({ type: 'REMOVE_ELEMENT', payload: element.id });
        setShowContextMenu(false);
    };

    const handleDoubleClick = (e: React.MouseEvent) => {
        if (state.previewMode) return;
        e.stopPropagation();
        if (['text', 'button', 'quiz'].includes(element.type)) {
            setIsEditing(true);
        }
    };

    const handleContentChange = (e: React.FocusEvent<HTMLElement>) => {
        setIsEditing(false);
        dispatch({
            type: 'UPDATE_ELEMENT',
            payload: {
                id: element.id,
                updates: { content: e.currentTarget.innerText }
            }
        });
    };

    const renderContent = () => {
        const commonProps = {
            onBlur: handleContentChange,
            contentEditable: isEditing,
            suppressContentEditableWarning: true,
            className: clsx(
                "w-full h-full outline-none leading-relaxed",
                isEditing && "cursor-text ring-1 ring-flow-ink ring-offset-2 bg-slate-50",
                element.style.textAlign === 'center' ? 'text-center' : element.style.textAlign === 'right' ? 'text-right' : 'text-left'
            )
        };

        switch (element.type) {
            case 'text':
                return <div {...commonProps} style={{ fontSize: element.style.fontSize, color: element.style.color, fontWeight: element.style.fontWeight }}>{element.content}</div>;
            case 'button':
                return (
                    <div
                        className={clsx(
                            "w-full h-full flex items-center justify-center text-center font-bold text-[13px] px-6 transition-all",
                            state.previewMode && "cursor-pointer bg-flow-ink text-white hover:bg-white hover:text-flow-ink border-2 border-flow-ink"
                        )}
                        style={{
                            backgroundColor: state.previewMode ? undefined : element.style.backgroundColor,
                            color: state.previewMode ? undefined : element.style.color,
                        }}
                    >
                        <span {...commonProps}>{element.content}</span>
                    </div>
                );
            case 'container':
                return (
                    <div className="w-full h-full border border-dashed border-slate-300 hover:border-flow-ink/40 transition-colors" style={{ backgroundColor: element.style.backgroundColor }}>
                        {!state.previewMode && !isSelected && <div className="absolute top-2 right-2 opacity-5"><Layout size={12} /></div>}
                    </div>
                );
            case 'divider':
                return <div className="w-full h-full" style={{ backgroundColor: element.style.backgroundColor || '#000000' }} />;
            case 'quiz':
                return (
                    <div className="w-full h-full p-8 bg-white border-2 border-flow-ink shadow-flow-md flex flex-col space-y-4">
                        <div className="flex items-center space-x-2 text-flow-ink">
                            <CheckCircle2 size={16} />
                            <span className="text-[10px] font-black tracking-[0.2em] uppercase">Academic Assessment</span>
                        </div>
                        <div {...commonProps} className={clsx(commonProps.className, "text-[16px] text-flow-ink font-bold leading-tight")}>{element.content}</div>
                        <div className="pt-4 h-0.5 bg-flow-ink w-12" />
                    </div>
                );
            case 'image':
                return (
                    <div className="w-full h-full relative group overflow-hidden border border-flow-border">
                        <img src={element.content} alt="content" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                        {!state.previewMode && <div className="absolute inset-0 bg-black/5" />}
                    </div>
                );
            default:
                return (
                    <div className="w-full h-full flex items-center justify-center bg-slate-50 border border-slate-100 italic text-[10px] text-flow-ink uppercase">
                        {element.type}
                    </div>
                );
        }
    };

    const responsiveStyles: React.CSSProperties = {
        ...element.style,
        width: typeof element.style.width === 'number' ? `${element.style.width}px` : element.style.width,
        height: typeof element.style.height === 'number' ? `${element.style.height}px` : element.style.height,
        left: typeof element.style.left === 'number' ? `${element.style.left}px` : element.style.left,
        top: typeof element.style.top === 'number' ? `${element.style.top}px` : element.style.top,
        zIndex: isSelected ? 1000 : element.style.zIndex as number,
        borderRadius: typeof element.style.borderRadius === 'number' ? `${element.style.borderRadius}px` : element.style.borderRadius,
    };

    return (
        <div
            ref={elementRef}
            onMouseDown={handleMouseDown}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            className={clsx(
                "absolute transition-shadow duration-200",
                !state.previewMode && (isSelected ? "ring-2 ring-flow-ink shadow-flow-xl z-[999]" : "hover:ring-1 hover:ring-slate-300 cursor-move"),
                state.previewMode && "pointer-events-none"
            )}
            style={responsiveStyles}
        >
            {/* Quick Context Menu (Academic High Contrast) */}
            {isSelected && !isEditing && !state.previewMode && (
                <div className="absolute -top-12 left-0 flex items-center space-x-1 bg-white border-2 border-flow-ink text-flow-ink rounded-lg px-2 py-1 shadow-flow-lg animate-pop-in z-[1001]">
                    <button onClick={() => setIsEditing(true)} className="p-1.5 hover:bg-flow-bg rounded-md" title="Edit Content"><Edit3 size={14} /></button>
                    <button onClick={handleDuplicate} className="p-1.5 hover:bg-flow-bg rounded-md" title="Duplicate"><Copy size={14} /></button>
                    <button onClick={handleDelete} className="p-1.5 hover:bg-red-50 text-red-600 rounded-md" title="Delete"><Trash2 size={14} /></button>
                    <div className="h-4 w-px bg-flow-border mx-1" />
                    <div className="p-1 cursor-grab active:cursor-grabbing text-slate-300 hover:text-flow-ink"><Move size={14} /></div>
                </div>
            )}

            {/* Custom Right-Click Menu */}
            {showContextMenu && (
                <div className="fixed bg-white border-2 border-flow-ink shadow-flow-xl py-1 w-44 z-[10000] animate-pop-in"
                    style={{ left: (Number(element.style.left) || 0) + 100, top: (Number(element.style.top) || 0) + 100 }}>
                    <button onClick={handleDuplicate} className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-flow-bg flex items-center justify-between group">
                        <span>Duplicate</span> <Copy size={12} className="text-slate-300 group-hover:text-flow-ink" />
                    </button>
                    <button onClick={() => handleChange('zIndex', (Number(element.style.zIndex) || 1) + 1)} className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-flow-bg flex items-center justify-between group">
                        <span>Bring Front</span> <ArrowUp size={12} className="text-slate-300 group-hover:text-flow-ink" />
                    </button>
                    <button onClick={() => handleChange('zIndex', (Number(element.style.zIndex) || 1) - 1)} className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-flow-bg flex items-center justify-between group">
                        <span>Send Back</span> <ArrowDown size={12} className="text-slate-300 group-hover:text-flow-ink" />
                    </button>
                    <div className="h-px bg-slate-100 my-1" />
                    <button onClick={handleDelete} className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest bg-red-50 text-red-600 flex items-center justify-between">
                        <span>Remove Unit</span> <Trash2 size={12} />
                    </button>
                </div>
            )}

            {/* Resize Handle - Sharp Focus Square */}
            {isSelected && !state.previewMode && (
                <button
                    onMouseDown={handleResizeStart}
                    className="absolute -bottom-2 -right-2 w-6 h-6 bg-white border-2 border-flow-ink text-flow-ink rounded-md flex items-center justify-center cursor-nwse-resize z-[1002] shadow-sm hover:scale-110 active:scale-95 transition-transform"
                >
                    <div className="w-1.5 h-1.5 bg-flow-ink" />
                </button>
            )}

            {renderContent()}
        </div>
    );
};

// Internal icon helpers for context menu
const ArrowUp = ({ size, className }: { size: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m18 15-6-6-6 6" />
    </svg>
);
const ArrowDown = ({ size, className }: { size: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m6 9 6 6 6-6" />
    </svg>
);
