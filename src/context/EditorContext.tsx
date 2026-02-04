import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { EditorElement, EditorState, ElementType } from '../types/dnd';
import { v4 as uuidv4 } from 'uuid';

// Exact Academic Palette
const FLOW_COLORS = {
    ink: '#000000',
    inkMuted: '#4a4a4a',
    grey: '#f5f5f5',
    white: '#ffffff',
    border: '#e0e0e0',
};

// Instructional Design Templates
const SECTION_TEMPLATES: Record<string, Partial<EditorElement>[]> = {
    header: [
        { type: 'container', style: { width: '100%', height: 160, backgroundColor: FLOW_COLORS.white, position: 'absolute', top: 0, left: 0, borderRadius: 0, borderBottom: `3px solid ${FLOW_COLORS.ink}` } },
        { type: 'text', content: 'COURSE MODULE TITLE', style: { fontSize: 28, fontWeight: 900, color: FLOW_COLORS.ink, position: 'absolute', top: 45, left: 40, letterSpacing: '0.02em' } } as any,
        { type: 'text', content: 'INSTRUCTIONAL UNIT 01 • ACADEMIC SESSION 2026', style: { fontSize: 13, fontWeight: 700, color: FLOW_COLORS.ink, position: 'absolute', top: 85, left: 40, letterSpacing: '0.1em' } } as any,
    ],
    learning_outcomes: [
        { type: 'text', content: 'Learning Outcomes', style: { fontSize: 20, fontWeight: 800, color: FLOW_COLORS.ink, position: 'absolute', top: 0, left: 0 } } as any,
        { type: 'text', content: '• Synthesize complex theoretical frameworks into practical applications.\n• Evaluate institutional policies using ethical decision-making models.\n• Construct professional academic reports following A4 standards.', style: { fontSize: 18, color: FLOW_COLORS.ink, position: 'absolute', top: 40, left: 0, width: 740, lineHeight: 1.8 } } as any,
    ],
    lesson_block: [
        { type: 'container', style: { width: '100%', height: 300, backgroundColor: FLOW_COLORS.white, position: 'absolute', top: 0, left: 0, border: `1px solid ${FLOW_COLORS.border}`, borderRadius: 4 } },
        { type: 'text', content: 'Core Concept Analysis', style: { fontSize: 18, fontWeight: 700, color: FLOW_COLORS.ink, position: 'absolute', top: 30, left: 30 } } as any,
        { type: 'text', content: 'Instructional content goes here. This section is designed for deep study and theoretical exploration. Ensure clarity in explanation and provide academic citations where necessary.', style: { fontSize: 18, color: FLOW_COLORS.ink, position: 'absolute', top: 70, left: 30, width: 680, lineHeight: 1.75 } } as any,
    ],
    assessment: [
        { type: 'quiz', content: 'Critical Reflection: How does the proposed framework align with institutional ethics?', style: { width: '100%', height: 180, position: 'absolute', top: 0, left: 0 } },
    ]
};

const FULL_TEMPLATES: Record<string, EditorElement[]> = {
    intro_course: [
        { id: uuidv4(), type: 'container', name: 'Background', style: { width: '100%', height: 1160, backgroundColor: FLOW_COLORS.white, position: 'absolute', top: 0, left: 0 } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'UnitLabel', content: 'UNIT 01', style: { fontSize: 12, fontWeight: 900, color: FLOW_COLORS.ink, position: 'absolute', top: 60, left: 60, letterSpacing: '0.4em' } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'Title', content: 'Introduction to Modern Ethics', style: { fontSize: 42, fontWeight: 900, color: FLOW_COLORS.ink, position: 'absolute', top: 85, left: 60, letterSpacing: '-0.02em' } } as EditorElement,
        { id: uuidv4(), type: 'divider', name: 'Line', style: { width: '100%', height: 3, backgroundColor: FLOW_COLORS.ink, position: 'absolute', top: 180, left: 0 } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'SyllabusLabel', content: 'OFFICIAL COURSE SYLLABUS', style: { fontSize: 11, fontWeight: 800, color: FLOW_COLORS.ink, position: 'absolute', top: 200, left: 60, letterSpacing: '0.2em' } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'OutcomeTitle', content: 'Primary Learning Outcomes', style: { fontSize: 20, fontWeight: 800, color: FLOW_COLORS.ink, position: 'absolute', top: 280, left: 60 } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'OutcomeList', content: '1. Establish a foundational understanding of ethical philosophy.\n2. Identify professional conflicts of interest in academic research.\n3. Apply moral reasoning to complex institutional scenarios.', style: { fontSize: 18, color: FLOW_COLORS.ink, position: 'absolute', top: 320, left: 60, width: 700, lineHeight: 1.8 } } as EditorElement,
        { id: uuidv4(), type: 'quiz', name: 'Assessment', content: 'Preliminary Quiz: Define the core difference between ethics and institutional compliance.', style: { width: 700, height: 200, position: 'absolute', top: 550, left: 60 } } as EditorElement,
    ],
    weekly_lecture: [
        { id: uuidv4(), type: 'container', name: 'BG', style: { width: '100%', height: 1160, backgroundColor: FLOW_COLORS.white, position: 'absolute', top: 0, left: 0 } } as EditorElement,
        { id: uuidv4(), type: 'container', name: 'Header', style: { width: '100%', height: 120, backgroundColor: FLOW_COLORS.ink, position: 'absolute', top: 0, left: 0 } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'LectureTitle', content: 'WEEK 04 • THEORETICAL FRAMEWORKS', style: { fontSize: 24, fontWeight: 800, color: FLOW_COLORS.white, position: 'absolute', top: 45, left: 60, letterSpacing: '0.05em' } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'Intro', content: 'Theoretical Foundations', style: { fontSize: 28, fontWeight: 800, color: FLOW_COLORS.ink, position: 'absolute', top: 180, left: 60 } } as EditorElement,
        { id: uuidv4(), type: 'text', name: 'Content', content: 'This week we explore the structural foundations of academic discipline. Students are expected to read the assigned chapters before attending the seminar session. Note the emphasis on peer-reviewed methodology.', style: { fontSize: 19, color: FLOW_COLORS.ink, position: 'absolute', top: 230, left: 60, width: 700, lineHeight: 1.8 } } as EditorElement,
        { id: uuidv4(), type: 'divider', name: 'Sep', style: { width: '40px', height: 4, backgroundColor: FLOW_COLORS.ink, position: 'absolute', top: 380, left: 60 } } as EditorElement,
    ]
};

const initialState: EditorState = {
    elements: [],
    selectedElementId: null,
    history: [[]],
    historyIndex: 0,
    previewMode: false,
    device: 'desktop',
    activeTab: 'elements',
};

type Action =
    | { type: 'ADD_ELEMENT'; payload: { type: ElementType; x?: number; y?: number } }
    | { type: 'DUPLICATE_ELEMENT'; payload: string }
    | { type: 'ADD_SECTION'; payload: { templateId: string; x: number; y: number } }
    | { type: 'UPDATE_ELEMENT'; payload: { id: string; updates: Partial<EditorElement> } }
    | { type: 'REMOVE_ELEMENT'; payload: string }
    | { type: 'SELECT_ELEMENT'; payload: string | null }
    | { type: 'SET_DEVICE'; payload: EditorState['device'] }
    | { type: 'SET_TAB'; payload: EditorState['activeTab'] }
    | { type: 'TOGGLE_PREVIEW' }
    | { type: 'UNDO' }
    | { type: 'REDO' }
    | { type: 'LOAD_TEMPLATE'; payload: EditorElement[] }
    | { type: 'CLEAR_CANVAS' }
    | { type: 'APPLY_FULL_TEMPLATE'; payload: string };

const editorReducer = (state: EditorState, action: Action): EditorState => {
    switch (action.type) {
        case 'ADD_ELEMENT': {
            const { type, x = 100, y = 100 } = action.payload;
            const newElement: EditorElement = {
                id: uuidv4(),
                type,
                name: `${type} Unit`,
                content: type === 'text' ? 'Draft instructional content...' :
                    type === 'button' ? 'Student Action' :
                        type === 'quiz' ? 'Learning Assessment Question' : 'Instructional Visual',
                style: {
                    position: 'absolute',
                    top: y,
                    left: x,
                    width: type === 'container' || type === 'quiz' ? 400 : type === 'divider' ? '100%' : type === 'text' ? 'auto' : 240,
                    height: type === 'container' || type === 'quiz' ? 240 : type === 'divider' ? 2 : type === 'text' ? 'auto' : 50,
                    backgroundColor: type === 'button' ? FLOW_COLORS.ink : 'transparent',
                    color: type === 'button' ? FLOW_COLORS.white : FLOW_COLORS.ink,
                    borderRadius: type === 'button' ? 4 : 0,
                    fontSize: 18, // Academic standard
                    fontWeight: 500,
                    zIndex: 1,
                    borderWidth: (type === 'container' || type === 'quiz' || type === 'divider') ? 2 : 0,
                    borderColor: (type === 'container' || type === 'quiz' || type === 'divider') ? FLOW_COLORS.border : 'transparent',
                },
            };
            const newElements = [...state.elements, newElement];
            const newHistory = state.history.slice(0, state.historyIndex + 1);
            newHistory.push(newElements);
            return { ...state, elements: newElements, selectedElementId: newElement.id, history: newHistory, historyIndex: newHistory.length - 1 };
        }
        case 'DUPLICATE_ELEMENT': {
            const target = state.elements.find(el => el.id === action.payload);
            if (!target) return state;
            const newElement = {
                ...target,
                id: uuidv4(),
                style: {
                    ...target.style,
                    top: (Number(target.style.top) || 0) + 40,
                    left: (Number(target.style.left) || 0) + 40,
                }
            };
            const newElements = [...state.elements, newElement];
            const newHistory = state.history.slice(0, state.historyIndex + 1);
            newHistory.push(newElements);
            return { ...state, elements: newElements, selectedElementId: newElement.id, history: newHistory, historyIndex: newHistory.length - 1 };
        }
        case 'ADD_SECTION': {
            const { templateId, x, y } = action.payload;
            const template = SECTION_TEMPLATES[templateId] || [];
            const newSectionElements = template.map(el => ({
                ...el,
                id: uuidv4(),
                style: { ...el.style, top: (Number(el.style?.top) || 0) + y, left: (Number(el.style?.left) || 0) + x }
            } as EditorElement));
            const newElements = [...state.elements, ...newSectionElements];
            const newHistory = state.history.slice(0, state.historyIndex + 1);
            newHistory.push(newElements);
            return { ...state, elements: newElements, history: newHistory, historyIndex: newHistory.length - 1 };
        }
        case 'APPLY_FULL_TEMPLATE': {
            const template = FULL_TEMPLATES[action.payload] || [];
            const newElements = template.map(el => ({ ...el, id: uuidv4() }));
            return { ...state, elements: newElements, history: [newElements], historyIndex: 0, selectedElementId: null };
        }
        case 'UPDATE_ELEMENT': {
            const { id, updates } = action.payload;
            const newElements = state.elements.map(el =>
                el.id === id ? { ...el, ...updates, style: { ...el.style, ...updates.style } } : el
            );
            const newHistory = state.history.slice(0, state.historyIndex + 1);
            newHistory.push(newElements);
            return { ...state, elements: newElements, history: newHistory, historyIndex: newHistory.length - 1 };
        }
        case 'REMOVE_ELEMENT': {
            const newElements = state.elements.filter(el => el.id !== action.payload);
            const newHistory = state.history.slice(0, state.historyIndex + 1);
            newHistory.push(newElements);
            return { ...state, elements: newElements, selectedElementId: null, history: newHistory, historyIndex: newHistory.length - 1 };
        }
        case 'SELECT_ELEMENT': return { ...state, selectedElementId: action.payload };
        case 'SET_DEVICE': return { ...state, device: action.payload };
        case 'SET_TAB': return { ...state, activeTab: action.payload };
        case 'TOGGLE_PREVIEW': return { ...state, previewMode: !state.previewMode };
        case 'UNDO':
            if (state.historyIndex > 0) {
                const newIndex = state.historyIndex - 1;
                return { ...state, elements: state.history[newIndex], historyIndex: newIndex, selectedElementId: null };
            }
            return state;
        case 'REDO':
            if (state.historyIndex < state.history.length - 1) {
                const newIndex = state.historyIndex + 1;
                return { ...state, elements: state.history[newIndex], historyIndex: newIndex };
            }
            return state;
        case 'LOAD_TEMPLATE': return { ...state, elements: action.payload, history: [action.payload], historyIndex: 0, selectedElementId: null };
        case 'CLEAR_CANVAS': return { ...state, elements: [], history: [[]], historyIndex: 0, selectedElementId: null };
        default: return state;
    }
};

interface EditorContextType { state: EditorState; dispatch: React.Dispatch<Action>; }
const EditorContext = createContext<EditorContextType | undefined>(undefined);
export const EditorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(editorReducer, initialState);
    return (<EditorContext.Provider value={{ state, dispatch }}>{children}</EditorContext.Provider>);
};
export const useEditor = () => {
    const context = useContext(EditorContext);
    if (!context) throw new Error('useEditor must be used within an EditorProvider');
    return context;
};
