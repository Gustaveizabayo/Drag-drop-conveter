import React from 'react';
import { useEditor } from '../context/EditorContext';
import {
    Plus, MousePointer2, Type, Image as ImageIcon,
    Square, Minus, Layout, Box,
    Layers, Sparkles, BookOpen, Columns,
    CheckCircle2, FileText, ListChecks, HelpCircle
} from 'lucide-react';
import { clsx } from 'clsx';
import type { ElementType } from '../types/dnd';

export const Sidebar: React.FC = () => {
    const { state, dispatch } = useEditor();
    const activeTab = state.activeTab;

    const handleQuickAdd = (type: ElementType) => {
        dispatch({ type: 'ADD_ELEMENT', payload: { type } });
    };

    const handleQuickAddSection = (templateId: string) => {
        dispatch({ type: 'ADD_SECTION', payload: { templateId, x: 0, y: 140 } });
    };

    const TabButton = ({ id, icon, label }: { id: typeof activeTab, icon: React.ReactNode, label: string }) => (
        <button
            onClick={() => dispatch({ type: 'SET_TAB', payload: id })}
            className={clsx(
                "flex flex-col items-center justify-center py-4 px-2 transition-all relative group",
                activeTab === id ? "text-flow-ink" : "text-slate-300 hover:text-slate-500"
            )}
        >
            {icon}
            <span className="text-[10px] font-bold uppercase mt-1.5 tracking-tighter">{label}</span>
            {activeTab === id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-flow-ink rounded-r-full" />
            )}
        </button>
    );

    return (
        <div className="w-72 h-screen bg-white border-r border-flow-border flex flex-col font-poppins relative z-[101] shadow-xl">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-flow-border bg-slate-50/50">
                <h2 className="text-xs font-black text-flow-ink uppercase tracking-[0.2em]">Course Designer</h2>
                <p className="text-[10px] text-slate-400 font-medium mt-1">Institutional Course Prep v4.0</p>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Slim Tab Rail */}
                <div className="w-20 border-r border-flow-border bg-white flex flex-col items-center pt-4">
                    <TabButton id="elements" icon={<Plus size={20} />} label="Add" />
                    <TabButton id="templates" icon={<Sparkles size={18} />} label="Units" />
                </div>

                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                    {activeTab === 'elements' && (
                        <div className="space-y-8 animate-pop-in">
                            {/* Academic Units */}
                            <section>
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center">
                                    <Layout size={12} className="mr-2" />
                                    Instructional Blocks
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleQuickAddSection('header')}
                                        className="sidebar-tool-card group"
                                    >
                                        <div className="w-8 h-8 rounded bg-slate-50 flex items-center justify-center mb-2 group-hover:bg-flow-ink group-hover:text-white transition-colors">
                                            <BookOpen size={16} />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase">Header</span>
                                    </button>
                                    <button
                                        onClick={() => handleQuickAddSection('learning_outcomes')}
                                        className="sidebar-tool-card group"
                                    >
                                        <div className="w-8 h-8 rounded bg-slate-50 flex items-center justify-center mb-2 group-hover:bg-flow-ink group-hover:text-white transition-colors">
                                            <ListChecks size={16} />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase">Outcomes</span>
                                    </button>
                                    <button
                                        onClick={() => handleQuickAddSection('lesson_block')}
                                        className="sidebar-tool-card group"
                                    >
                                        <div className="w-8 h-8 rounded bg-slate-50 flex items-center justify-center mb-2 group-hover:bg-flow-ink group-hover:text-white transition-colors">
                                            <Columns size={16} />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase">Lesson</span>
                                    </button>
                                    <button
                                        onClick={() => handleQuickAddSection('assessment')}
                                        className="sidebar-tool-card group"
                                    >
                                        <div className="w-8 h-8 rounded bg-slate-50 flex items-center justify-center mb-2 group-hover:bg-flow-ink group-hover:text-white transition-colors">
                                            <HelpCircle size={16} />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase">Quiz</span>
                                    </button>
                                </div>
                            </section>

                            {/* Core Elements */}
                            <section>
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center">
                                    <Box size={12} className="mr-2" />
                                    Education Core
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleQuickAdd('text')}
                                        className="sidebar-tool-card group"
                                    >
                                        <Type size={18} className="text-slate-400 group-hover:text-flow-ink mb-1" />
                                        <span className="text-[10px] font-bold text-slate-500 uppercase">Text unit</span>
                                    </button>
                                    <button
                                        onClick={() => handleQuickAdd('button')}
                                        className="sidebar-tool-card group"
                                    >
                                        <MousePointer2 size={18} className="text-slate-400 group-hover:text-flow-ink mb-1" />
                                        <span className="text-[10px] font-bold text-slate-500 uppercase">Action</span>
                                    </button>
                                    <button
                                        onClick={() => handleQuickAdd('image')}
                                        className="sidebar-tool-card group"
                                    >
                                        <ImageIcon size={18} className="text-slate-400 group-hover:text-flow-ink mb-1" />
                                        <span className="text-[10px] font-bold text-slate-500 uppercase">Visual</span>
                                    </button>
                                    <button
                                        onClick={() => handleQuickAdd('quiz')}
                                        className="sidebar-tool-card group"
                                    >
                                        <CheckCircle2 size={18} className="text-slate-400 group-hover:text-flow-ink mb-1" />
                                        <span className="text-[10px] font-bold text-slate-500 uppercase">Quiz Unit</span>
                                    </button>
                                </div>
                            </section>

                            {/* Instructional Markers */}
                            <section>
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center">
                                    <Layers size={12} className="mr-2" />
                                    Markers
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => handleQuickAdd('divider')}
                                        className="h-10 px-4 bg-white border border-slate-100 rounded-lg hover:border-flow-ink flex items-center space-x-2 transition-all group"
                                    >
                                        <Minus size={14} className="text-slate-300 group-hover:text-flow-ink" />
                                        <span className="text-[9px] font-bold uppercase text-slate-400 group-hover:text-flow-ink">Split</span>
                                    </button>
                                    <button
                                        onClick={() => handleQuickAdd('container')}
                                        className="h-10 px-4 bg-white border border-slate-100 rounded-lg hover:border-flow-ink flex items-center space-x-2 transition-all group"
                                    >
                                        <Square size={14} className="text-slate-300 group-hover:text-flow-ink" />
                                        <span className="text-[9px] font-bold uppercase text-slate-400 group-hover:text-flow-ink">Zone</span>
                                    </button>
                                </div>
                            </section>
                        </div>
                    )}

                    {activeTab === 'templates' && (
                        <div className="animate-pop-in space-y-4">
                            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Course Full Prints</h3>
                            <div className="grid grid-cols-1 gap-3">
                                <div
                                    onClick={() => dispatch({ type: 'APPLY_FULL_TEMPLATE', payload: 'intro_course' })}
                                    className="p-5 bg-white border border-flow-border rounded-xl cursor-pointer hover:border-flow-ink hover:shadow-lg transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-16 h-16 bg-flow-ink/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700" />
                                    <FileText size={20} className="mb-4 text-flow-ink" />
                                    <h4 className="font-bold text-sm text-flow-ink uppercase tracking-tight">Introductory Course</h4>
                                    <p className="text-[10px] text-slate-400 mt-1 uppercase leading-relaxed font-semibold">Foundational Lecture Structure</p>
                                </div>
                                <div
                                    onClick={() => dispatch({ type: 'APPLY_FULL_TEMPLATE', payload: 'weekly_lecture' })}
                                    className="p-5 bg-white border border-flow-border rounded-xl cursor-pointer hover:border-flow-ink hover:shadow-lg transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-16 h-16 bg-flow-ink/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700" />
                                    <BookOpen size={20} className="mb-4 text-flow-ink" />
                                    <h4 className="font-bold text-sm text-flow-ink uppercase tracking-tight">Weekly Lecture Content</h4>
                                    <p className="text-[10px] text-slate-400 mt-1 uppercase leading-relaxed font-semibold">Weekly Semantic Organization</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* License Footer */}
            <div className="p-6 bg-slate-50/50 border-t border-flow-border">
                <div className="flex items-center justify-between mb-3 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                    <span>Institutional License</span>
                    <span className="px-1.5 py-0.5 bg-flow-ink text-white rounded text-[8px]">ACTIVE</span>
                </div>
                <div className="text-[11px] font-medium text-slate-500 leading-relaxed">
                    FlowDesigner Pro Edition <br />
                    Copyright © 2026 Academic Labs.
                </div>
            </div>
        </div>
    );
};
