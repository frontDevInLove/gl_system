import { describe, expect, it } from 'vitest';
import { renderTextTree } from '../renderTextTree';
import { parseTree } from '../parseTree';

describe('renderTextTree', () => {
    it('shows a single node when there are no children', () => {
        const tree = parseTree('42');
        expect(renderTextTree(tree)).toBe('42');
    });

    it('renders complex tree structure correctly', () => {
        const tree = parseTree('(1 (2 3) 4 (5 (6 7) 8) 9)');
        const ascii = renderTextTree(tree);

        expect(ascii).toBe(`├─ 1
│  ├─ 2
│  └─ 3
├─ 4
│  ├─ 5
│  │  ├─ 6
│  │  └─ 7
│  └─ 8
└─ 9`);
    });
});
