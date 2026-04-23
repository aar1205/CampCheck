import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Element } from 'hast';

const rehypeCleanStyles: Plugin = () => {
  return (tree: any) => {
    visit(tree, 'element', (node: Element) => {
      const tag = node.tagName;

      // Remove inline styles from table elements
      if (['table', 'thead', 'tbody', 'tr', 'th', 'td'].includes(tag)) {
        delete node.properties.style;
      }

      // For divs: keep background & border-left only (for info-boxes), remove padding/margin
      if (tag === 'div' && node.properties.style) {
        const style = String(node.properties.style);
        const keep: string[] = [];
        if (style.includes('background')) keep.push('background');
        if (style.includes('border-left')) keep.push('border-left');
        if (keep.length > 0) {
          node.properties.style = keep.join('; ');
        } else {
          delete node.properties.style;
        }
      }
    });
  };
};

export default rehypeCleanStyles;
