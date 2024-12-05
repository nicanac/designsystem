// doc.interface.ts
export interface DocParameter {
  name: string;
  type: string;
}
export interface DocProperty {
  name: string;
  type: string;
  description?: string;
  modifiers?: string[];
}

export interface DocInput extends DocProperty {}
export interface DocOutput extends DocProperty {}
export interface DocMethod {
  name: string;
  parameters: DocParameter[];
  returnType: string;
  description?: string;
}

export interface DocItem {
  name: string;
  kind: string;
  properties: DocProperty[];
  methods: DocMethod[];
  inputs: DocInput[];
  outputs: DocOutput[];
  decorators: string[];
  description?: string;
}
