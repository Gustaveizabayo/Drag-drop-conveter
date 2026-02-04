import React, { useState, useEffect } from 'react';
import { useEditor } from '../context/EditorContext';
import {
    ArrowUp, ArrowDown, Trash2,
    Type, Palette, Layout, ChevronRight,
    Type as FontIcon, AlignLeft, AlignCenter, AlignRight,
    Layers as LayersIcon, Sliders, Settings2, Globe, Command,
    Maximize, Square, Smartphone, Tablet, Monitor, Bold, Italic
} from 'lucide-react';
import { clsx } from 'clsx';

export const PropertiesPanel: React.FC = () => {
    const { state, dispatch } = useEditor();
    const selectedElement = state.elements.find(el => el.id === state.selectedElementId);

    const [localContent, setLocalContent] = useState('');

    useEffect(() => {
        if (selectedElement) {
            setLocalContent(selectedElement.content || '');
        }
    }, [selectedElement?.id]);

    if (!selectedElement) {
        return (
            <div className="w-80 bg-white border-l border-flow-border p-12 flex flex-col items-center justify-center text-center space-y-6 font-poppins">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 shadow-inner">
                    <Settings2 size={24} />
                </div>
                <div>
                    <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">Editor Settings</h3>
                    <p className="text-[10px] text-slate-400 mt-3 leading-[1.8]">Select a component to adjust its fine-grain parameters.</p>
                </div>
            </div>
        );
    }

    const handleChange = (key: string, value: any) => {
        dispatch({
            type: 'UPDATE_ELEMENT',
            payload: {
                id: selectedElement.id,
                updates: {
                    style: {
                        ...selectedElement.style,
                        [key]: value
                    }
                }
            }
        });
    };

    const handleContentCommit = () => {
        dispatch({
            type: 'UPDATE_ELEMENT',
            payload: {
                id: selectedElement.id,
                updates: { content: localContent }
            }
        });
    };

    const PropertySection = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
        <div className="space-y-4 animate-pop-in mb-10">
            <div className="flex items-center space-x-3 text-slate-300">
                {icon}
                <h3 className="text-[9px] font-bold uppercase tracking-[0.2em]">{title}</h3>
            </div>
            <div className="space-y-4">
                {children}
            </div>
        </div>
    );

    return (
        <div className="w-80 bg-white border-l border-flow-border flex flex-col h-full z-20 shadow-sm font-poppins">
            <div className="p-6 border-b border-flow-border flex items-center justify-between bg-white">
                <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white px-3 py-1 bg-flow-ink rounded-sm">{selectedElement.type}</span>
                    <span className="text-[10px] font-bold text-slate-300">ID: {selectedElement.id.slice(0, 4)}</span>
                </div>
                <button
                    onClick={() => dispatch({ type: 'REMOVE_ELEMENT', payload: selectedElement.id })}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 scrollbar-hide pb-32">
                {/* Text Logic */}
                {['text', 'button', 'quiz'].includes(selectedElement.type) && (
                    <PropertySection title="Typography" icon={<Type size={14} />}>
                        <div className="space-y-5">
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type Size (PX)</label>
                                <div className="flex items-center space-x-4 bg-slate-50 rounded-lg px-4 py-3 border border-flow-border">
                                    <input
                                        type="range"
                                        min="10"
                                        max="72"
                                        step="1"
                                        value={parseInt(String(selectedElement.style.fontSize)) || 16}
                                        onChange={(e) => handleChange('fontSize', parseInt(e.target.value))}
                                        className="flex-1 accent-flow-ink h-1.5"
                                    />
                                    <span className="text-xs font-bold text-flow-ink w-8">{selectedElement.style.fontSize}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                <button onClick={() => handleChange('textAlign', 'left')} className={clsx("p-3 rounded-lg border transition-all", selectedElement.style.textAlign === 'left' ? "bg-flow-ink text-white shadow-md border-flow-ink" : "bg-white text-slate-400 border-flow-border hover:bg-slate-50")}><AlignLeft size={16} className="mx-auto" /></button>
                                <button onClick={() => handleChange('textAlign', 'center')} className={clsx("p-3 rounded-lg border transition-all", selectedElement.style.textAlign === 'center' ? "bg-flow-ink text-white shadow-md border-flow-ink" : "bg-white text-slate-400 border-flow-border hover:bg-slate-50")}><AlignCenter size={16} className="mx-auto" /></button>
                                <button onClick={() => handleChange('textAlign', 'right')} className={clsx("p-3 rounded-lg border transition-all", selectedElement.style.textAlign === 'right' ? "bg-flow-ink text-white shadow-md border-flow-ink" : "bg-white text-slate-400 border-flow-border hover:bg-slate-50")}><AlignRight size={16} className="mx-auto" /></button>
                            </div>

                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handleChange('fontWeight', selectedElement.style.fontWeight === 800 ? 500 : 800)}
                                    className={clsx("flex-1 p-3 rounded-lg border text-[10px] font-bold uppercase transition-all", selectedElement.style.fontWeight === 800 ? "bg-flow-ink text-white" : "bg-white text-slate-500 border-flow-border")}
                                >
                                    Extra Bold
                                </button>
                                <button
                                    onClick={() => handleChange('fontStyle', selectedElement.style.fontStyle === 'italic' ? 'normal' : 'italic')}
                                    className={clsx("flex-1 p-3 rounded-lg border text-[10px] font-bold uppercase transition-all", selectedElement.style.fontStyle === 'italic' ? "bg-flow-ink text-white" : "bg-white text-slate-500 border-flow-border")}
                                >
                                    Emphasis
                                </button>
                            </div>
                        </div>
                    </PropertySection>
                )}

                {/* Colors */}
                <PropertySection title="Unit Pigment" icon={<Palette size={14} />}>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-flow-border group shadow-sm">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Background</span>
                            <div className="flex items-center space-x-3">
                                <span className="text-[10px] font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity uppercase">{String(selectedElement.style.backgroundColor).toUpperCase()}</span>
                                <input
                                    type="color"
                                    value={selectedElement.style.backgroundColor as string || '#ffffff'}
                                    onChange={(e) => handleChange('backgroundColor', e.target.value)}
                                    className="w-10 h-10 border-2 border-white rounded-md cursor-pointer shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-flow-border group shadow-sm">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ink Color</span>
                            <div className="flex items-center space-x-3">
                                <span className="text-[10px] font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity uppercase">{String(selectedElement.style.color).toUpperCase()}</span>
                                <input
                                    type="color"
                                    value={selectedElement.style.color as string || '#000000'}
                                    onChange={(e) => handleChange('color', e.target.value)}
                                    className="w-10 h-10 border-2 border-white rounded-md cursor-pointer shadow-sm"
                                />
                            </div>
                        </div>
                    </div>
                </PropertySection>

                {/* Geometry */}
                <PropertySection title="Geometry" icon={<Maximize size={14} />}>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">W (PX)</label>
                            <input
                                type="text"
                                value={selectedElement.style.width || ''}
                                onChange={(e) => handleChange('width', e.target.value)}
                                className="w-full px-4 py-3 text-xs bg-slate-50 border border-flow-border rounded-lg outline-none focus:border-flow-ink"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">H (PX)</label>
                            <input
                                type="text"
                                value={selectedElement.style.height || ''}
                                onChange={(e) => handleChange('height', e.target.value)}
                                className="w-full px-4 py-3 text-xs bg-slate-50 border border-flow-border rounded-lg outline-none focus:border-flow-ink"
                            />
                        </div>
                    </div>

                    <div className="pt-2 space-y-3">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex justify-between">
                            <span>Sharpness</span>
                            <span className="text-flow-ink">{selectedElement.style.borderRadius}PX</span>
                        </label>
                        <div className="flex bg-slate-100 p-1.5 rounded-lg border border-flow-border">
                            {[0, 2, 4, 8, 12].map(val => (
                                <button
                                    key={val}
                                    onClick={() => handleChange('borderRadius', val)}
                                    className={clsx(
                                        "flex-1 py-1.5 text-[9px] font-black rounded-md transition-all",
                                        selectedElement.style.borderRadius === val ? "bg-white text-flow-ink shadow-sm" : "text-slate-400 hover:text-slate-600"
                                    )}
                                >
                                    {val === 0 ? 'SHARP' : val}
                                </button>
                            ))}
                        </div>
                    </div>
                </PropertySection>

                {/* Content Data */}
                <PropertySection title="Unit Content" icon={<Command size={14} />}>
                    <textarea
                        value={localContent}
                        onChange={(e) => setLocalContent(e.target.value)}
                        onBlur={handleContentCommit}
                        className="w-full px-4 py-4 text-[13px] font-semibold border border-flow-border bg-slate-50 rounded-lg focus:ring-2 focus:ring-black/5 focus:border-flow-ink outline-none transition-all min-h-[140px] leading-relaxed"
                        placeholder="Draft instructional content..."
                    />
                </PropertySection>

                {/* Quick Z-Index */}
                <div className="mt-8 grid grid-cols-2 gap-3 pb-8">
                    <button
                        onClick={() => handleChange('zIndex', (Number(selectedElement.style.zIndex) || 1) + 1)}
                        className="flex items-center justify-center space-x-3 p-4 bg-white border-2 border-slate-100 rounded-lg shadow-sm hover:border-flow-ink transition-all group"
                    >
                        <ArrowUp size={16} className="text-slate-300 group-hover:text-flow-ink" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-flow-ink">Forward</span>
                    </button>
                    <button
                        onClick={() => handleChange('zIndex', (Number(selectedElement.style.zIndex) || 1) - 1)}
                        className="flex items-center justify-center space-x-3 p-4 bg-white border-2 border-slate-100 rounded-lg shadow-sm hover:border-flow-ink transition-all group"
                    >
                        <ArrowDown size={16} className="text-slate-300 group-hover:text-flow-ink" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-flow-ink">Backward</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
