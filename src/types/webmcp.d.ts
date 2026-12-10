export type WebMcpToolContent = {
  type: "text";
  text: string;
};

export type WebMcpToolResult = {
  content: WebMcpToolContent[];
  isError?: boolean;
};

export type WebMcpToolAnnotations = {
  title?: string;
  readOnlyHint?: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  consequentialHint?: boolean;
  openWorldHint?: boolean;
};

export type WebMcpToolClient = {
  requestUserInteraction?: (callback: () => Promise<unknown>) => Promise<unknown>;
};

export type WebMcpToolDefinition = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: WebMcpToolAnnotations;
  execute: (
    args: Record<string, unknown>,
    client?: WebMcpToolClient,
  ) => Promise<WebMcpToolResult> | WebMcpToolResult;
};

export type ModelContextApi = {
  registerTool: (tool: WebMcpToolDefinition, options?: { signal?: AbortSignal }) => Promise<void> | void;
  unregisterTool?: (name: string) => Promise<void> | void;
};

declare global {
  interface Navigator {
    modelContext?: ModelContextApi;
  }
  interface Document {
    modelContext?: ModelContextApi;
  }
}

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
  }
}
