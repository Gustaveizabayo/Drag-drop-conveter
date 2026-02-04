export type ElementType =
    | 'text'
    | 'image'
    | 'button'
    | 'container'
    | 'input'
    | 'video'
    | 'icon'
    | 'shape'
    | 'section'
    | 'quiz'
    | 'divider';

export interface SectionTemplate {
    id: string;
    name: string;
    elements: Partial<EditorElement>[];
}

export interface ElementStyle {
    [key: string]: string | number | undefined;
    width?: string | number;
    height?: string | number;
    backgroundColor?: string;
    color?: string;
    fontSize?: string | number;
    fontWeight?: string | number;
    fontStyle?: 'normal' | 'italic';
    textAlign?: 'left' | 'center' | 'right' | 'justify';
    borderRadius?: string | number;
    borderWidth?: string | number;
    borderColor?: string;
    padding?: string | number;
    margin?: string | number;
    zIndex?: number;
    top?: string | number;
    left?: string | number;
    position?: 'absolute' | 'relative' | 'static';
    opacity?: number;
    boxShadow?: string;
    display?: string;
    alignItems?: string;
    justifyContent?: string;
    letterSpacing?: string;
    lineHeight?: string | number;
}

export interface EditorElement {
    id: string;
    type: ElementType;
    name: string;
    content?: string;
    style: ElementStyle;
    parentId?: string | null;
    settings?: Record<string, any>;
}

export interface EditorState {
    elements: EditorElement[];
    selectedElementId: string | null;
    history: EditorElement[][];
    historyIndex: number;
    device: 'desktop' | 'tablet' | 'mobile';
    previewMode: boolean;
    activeTab: 'elements' | 'templates';
}

export interface DragItem {
    type: ElementType;
}
