// doc-extractor.ts
import * as ts from 'typescript';
import { DocItem, DocMethod, DocProperty } from './doc.interface';

export class DocumentationExtractor {
  public extract(sourceFile: ts.SourceFile): DocItem[] {
    const items: DocItem[] = [];

    ts.forEachChild(sourceFile, (node) => {
      if (ts.isClassDeclaration(node)) {
        items.push(this.extractClass(node));
      }
    });

    return items;
  }

  private extractClass(node: ts.ClassDeclaration): DocItem {
    const item: DocItem = {
      name: node.name?.text || 'Anonymous',
      kind: 'class',
      properties: [],
      methods: [],
      inputs: [],
      outputs: [],
      decorators: this.extractDecorators(node),
      description: this.extractJSDoc(node),
    };

    node.members.forEach((member) => {
      if (ts.isPropertyDeclaration(member)) {
        const prop = this.extractProperty(member);
        if (this.hasDecorator(member, 'Input')) {
          item.inputs.push(prop);
        } else if (this.hasDecorator(member, 'Output')) {
          item.outputs.push(prop);
        } else {
          item.properties.push(prop);
        }
      } else if (ts.isMethodDeclaration(member)) {
        item.methods.push(this.extractMethod(member));
      }
    });

    return item;
  }

  private extractMethod(node: ts.MethodDeclaration): DocMethod {
    return {
      name: node.name.getText(),
      parameters: node.parameters.map((p) => ({
        name: p.name.getText(),
        type: p.type?.getText() || 'any',
      })),
      returnType: node.type?.getText() || 'void',
      description: this.extractJSDoc(node),
    };
  }

  private extractProperty(node: ts.PropertyDeclaration): DocProperty {
    return {
      name: node.name.getText(),
      type: node.type?.getText() || 'any',
      description: this.extractJSDoc(node),
      modifiers: node.modifiers?.map((m) => m.getText()),
    };
  }

  private extractDecorators(node: ts.Node): string[] {
    const decoratedNode = node as ts.HasDecorators;
    const decorators = ts.getDecorators(node as ts.HasDecorators);
    return decorators?.map((d) => d.expression.getText().split('(')[0]) || [];
  }

  private extractJSDoc(node: ts.Node): string | undefined {
    const jsDocNodes = (node as any).jsDoc;
    if (!jsDocNodes || jsDocNodes.length === 0) return undefined;

    const mainDoc = jsDocNodes[0];
    let description = '';

    // Get main description
    if (mainDoc.comment) {
      description =
        typeof mainDoc.comment === 'string'
          ? mainDoc.comment
          : mainDoc.comment.map((part: any) => part.text || '').join('');
    }

    // Get tags
    if (mainDoc.tags) {
      const descriptionTag = mainDoc.tags.find(
        (tag: any) => tag.tagName.text === 'description',
      );
      if (descriptionTag?.comment) {
        description =
          typeof descriptionTag.comment === 'string'
            ? descriptionTag.comment
            : descriptionTag.comment
                .map((part: any) => part.text || '')
                .join('');
      }
    }

    // Clean up description
    if (description) {
      description = description
        .replace(/<inf-action-menu[\s\S]*?\/>/g, '') // Remove HTML examples
        .replace(/<p-button[\s\S]*?\/>/g, '') // Remove button examples
        .replace(/\r?\n/g, ' ') // Normalize line endings
        .replace(/\s+/g, ' ') // Normalize whitespace
        .trim();
    }

    return description || undefined;
  }

  private hasDecorator(node: ts.Node, name: string): boolean {
    const decorators = ts.getDecorators(node as ts.HasDecorators);
    return (
      decorators?.some((d) => d.expression.getText().startsWith(name)) || false
    );
  }
}
