/**
 * Convert fenced `mermaid` code blocks into semantic diagram containers.
 * Rendering is deferred to the browser and Mermaid is loaded only on pages
 * that actually contain a diagram.
 */
export default function rehypeMermaid() {
  return (tree) => {
    walk(tree);
  };
}

function walk(node) {
  if (!node?.children) return;

  node.children = node.children.map((child) => {
    if (
      child?.tagName === 'pre' &&
      child.children?.length === 1 &&
      child.children[0]?.tagName === 'code' &&
      child.children[0].properties?.className?.includes('language-mermaid')
    ) {
      const source = extractText(child.children[0]).trim();
      return {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['mermaid-diagram'],
          dataMermaidSource: source,
          role: 'img',
          ariaLabel: 'Mermaid 图表',
        },
        children: [{ type: 'text', value: source }],
      };
    }

    walk(child);
    return child;
  });
}

function extractText(node) {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(extractText).join('');
}
