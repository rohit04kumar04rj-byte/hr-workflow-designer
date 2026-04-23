import type { Node, Edge } from '../store/useWorkflowStore';

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export interface ValidationError {
  nodeId?: string;
  edgeId?: string;
  message: string;
  severity: 'error' | 'warning';
}

export const validator = {
  // Validate a single node
  validateNode(node: Node): ValidationError[] {
    const errors: ValidationError[] = [];

    if (!node.data.label || node.data.label.trim() === '') {
      errors.push({
        nodeId: node.id,
        message: 'Node label is required',
        severity: 'error',
      });
    }

    if (node.data.label && node.data.label.length > 100) {
      errors.push({
        nodeId: node.id,
        message: 'Node label must be less than 100 characters',
        severity: 'error',
      });
    }

    return errors;
  },

  // Validate the entire workflow
  validateWorkflow(nodes: Node[], edges: Edge[]): ValidationResult {
    const errors: ValidationError[] = [];

    // Check for start node
    const hasStartNode = nodes.some((n) => n.type === 'start');
    if (!hasStartNode) {
      errors.push({
        message: 'Workflow must have at least one Start node',
        severity: 'error',
      });
    }

    // Check for end node
    const hasEndNode = nodes.some((n) => n.type === 'end');
    if (!hasEndNode) {
      errors.push({
        message: 'Workflow must have at least one End node',
        severity: 'error',
      });
    }

    // Validate each node
    nodes.forEach((node) => {
      errors.push(...this.validateNode(node));
    });

    // Check for orphaned nodes (not start/end and no connections)
    const connectedNodeIds = new Set<string>();
    edges.forEach((edge) => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });

    nodes.forEach((node) => {
      if (node.type !== 'start' && node.type !== 'end' && !connectedNodeIds.has(node.id)) {
        errors.push({
          nodeId: node.id,
          message: `Node "${node.data.label}" is not connected to any other node`,
          severity: 'warning',
        });
      }
    });

    // Check for circular dependencies
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const hasCycle = (nodeId: string, edges: Edge[]): boolean => {
      visited.add(nodeId);
      recursionStack.add(nodeId);

      const outgoingEdges = edges.filter((e) => e.source === nodeId);
      for (const edge of outgoingEdges) {
        if (!visited.has(edge.target)) {
          if (hasCycle(edge.target, edges)) {
            return true;
          }
        } else if (recursionStack.has(edge.target)) {
          return true;
        }
      }

      recursionStack.delete(nodeId);
      return false;
    };

    // Check each start node for cycles
    const startNodes = nodes.filter((n) => n.type === 'start');
    for (const startNode of startNodes) {
      if (hasCycle(startNode.id, edges)) {
        errors.push({
          message: 'Workflow contains circular dependencies',
          severity: 'error',
        });
        break;
      }
    }

    return {
      isValid: !errors.some((e) => e.severity === 'error'),
      errors,
    };
  },
};