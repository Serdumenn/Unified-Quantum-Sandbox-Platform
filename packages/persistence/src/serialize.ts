import type { Workspace } from '@uqsp/shared-schema';

export const serializeWorkspace = (workspace: Workspace): string => {
    return JSON.stringify(workspace, null, 2);
};

export const deserializeWorkspace = (json: string): Workspace => {
    return JSON.parse(json) as Workspace;
};
