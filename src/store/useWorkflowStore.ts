import { create } from 'zustand';

export interface Node {
  id: string;
  type: 'start' | 'task' | 'approval' | 'end';
  position: { x: number; y: number };
  data: {
    label: string;
    description?: string;
    assignee?: string;
    dueDate?: string;
    status?: 'pending' | 'in_progress' | 'completed' | 'rejected';
  };
}

export interface Edge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: string | null;

  addNode: (node: Node) => void;
  updateNode: (id: string, data: Partial<Node['data']>) => void;
  updateNodePosition: (id: string, position: Node['position']) => void;
  removeNode: (id: string) => void;
  selectNode: (id: string | null) => void;
  addEdge: (edge: Edge) => void;
  removeEdge: (id: string) => void;
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
}

export const useWorkflowStore = create<WorkflowState>((set) => ({
  nodes: [
    {
      id: 'start-1',
      type: 'start',
      position: { x: 100, y: 200 },
      data: { label: 'Start', status: 'completed' },
    },
  ],
  edges: [],
  selectedNode: null,

  addNode: (node) =>
    set((state) => ({ nodes: [...state.nodes, node] })),

  updateNode: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n
      ),
    })),

  updateNodePosition: (id, position) =>
    set((state) => ({
      nodes: state.nodes.map((n) => (n.id === id ? { ...n, position } : n)),
    })),

  removeNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
      selectedNode: state.selectedNode === id ? null : state.selectedNode,
    })),

  selectNode: (id) => set({ selectedNode: id }),

  addEdge: (edge) =>
    set((state) => ({ edges: [...state.edges, edge] })),

  removeEdge: (id) =>
    set((state) => ({ edges: state.edges.filter((e) => e.id !== id) })),

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
}));
