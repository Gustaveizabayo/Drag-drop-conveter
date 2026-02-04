import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Canvas } from './Canvas';
import { PropertiesPanel } from './PropertiesPanel';
import { Toolbar } from './Toolbar';
import { useEditor } from '../context/EditorContext';

export const Editor: React.FC = () => {
    const { state, dispatch } = useEditor();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'z') {
                    if (e.shiftKey) {
                        dispatch({ type: 'REDO' });
                    } else {
                        dispatch({ type: 'UNDO' });
                    }
                } else if (e.key === 'y') {
                    dispatch({ type: 'REDO' });
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [dispatch]);

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-flow-bg font-poppins">
            <Toolbar />
            <div className="flex flex-1 overflow-hidden">
                {!state.previewMode && <Sidebar />}
                <div className="flex-1 relative overflow-auto scrollbar-hide">
                    <Canvas />
                </div>
                {!state.previewMode && <PropertiesPanel />}
            </div>

            {/* Academic Preview Notification */}
            {state.previewMode && (
                <div className="fixed bottom-12 left-1/2 -translate-x-1/2 px-10 py-5 bg-flow-ink text-white rounded-lg text-[10px] font-black tracking-[0.3em] uppercase shadow-2xl border border-white/10 animate-pop-in z-[2000] flex items-center space-x-4">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_8px_#fff]" />
                    <span>Student Context Preview</span>
                </div>
            )}
        </div>
    );
};
