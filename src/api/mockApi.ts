import type { Node, Edge } from '../store/useWorkflowStore';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  async getWorkflow(): Promise<{ nodes: Node[]; edges: Edge[] }> {
    await delay(500);
    return {
      nodes: [
        {
          id: 'start-1',
          type: 'start',
          position: { x: 100, y: 200 },
          data: { label: 'Start', status: 'completed' },
        },
      ],
      edges: [],
    };
  },

  async saveWorkflow(data: { nodes: Node[]; edges: Edge[] }): Promise<boolean> {
    await delay(800);
    console.log('Workflow saved:', data);
    return true;
  },

  async validateWorkflow(nodes: Node[], edges: Edge[]): Promise<{ valid: boolean; errors: string[] }> {
    await delay(300);
    const errors: string[] = [];
    
    if (!nodes.some((n) => n.type === 'start')) {
      errors.push('Workflow must have a Start node');
    }
    if (!nodes.some((n) => n.type === 'end')) {
      errors.push('Workflow must have an End node');
    }

    if (nodes.length > 1 && edges.length === 0) {
      errors.push('Workflow nodes should be connected');
    }
    
    return { valid: errors.length === 0, errors };
  },

  async getAssignees(): Promise<{ id: string; name: string }[]> {
    await delay(200);
    return [
      { id: '1', name: 'John Doe' },
      { id: '2', name: 'Jane Smith' },
      { id: '3', name: 'Bob Johnson' },
      { id: '4', name: 'Alice Williams' },
    ];
  },
};

export const getAutomations = () => {
  return Promise.resolve([
    { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
    { id: 'generate_doc', label: 'Generate Doc', params: ['template'] },
  ]);
};

interface WorkflowSimulationInput {
  nodes: Node[];
}

export const simulateWorkflow = (workflow: WorkflowSimulationInput) => {
  return Promise.resolve({
    steps: workflow.nodes.map((n) => ({
      message: `Executed ${n.type}`,
    })),
  });
};
