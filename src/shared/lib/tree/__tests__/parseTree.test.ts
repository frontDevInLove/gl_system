import { describe, expect, it } from 'vitest';
import { parseTree } from '../parseTree';
import { TreeParseError } from '@/shared/types/tree';

describe('parseTree', () => {
    it('parses a deeply nested s-expression', () => {
        const tree = parseTree('(1 (2 (4 5 6 (7) 108 (9)) 3))');

        expect(tree.value).toBe('1');
        expect(tree.children.map((node) => node.value)).toEqual(['2', '3']);

        const [node2, node3] = tree.children;
        expect(node3.children).toHaveLength(0);

        expect(node2.children.map((node) => node.value)).toEqual(['4', '5', '6', '108']);
        const node6 = node2.children[2];
        const node108 = node2.children[3];
        expect(node6.children.map((node) => node.value)).toEqual(['7']);
        expect(node108.children.map((node) => node.value)).toEqual(['9']);
    });

    it('parses a single node with siblings in parentheses', () => {
        const tree = parseTree('(4 5 6)');

        expect(tree.value).toBe('');
        expect(tree.children).toHaveLength(3);
        expect(tree.children.map((node) => node.value)).toEqual(['4', '5', '6']);
        tree.children.forEach((node) => expect(node.children).toHaveLength(0));
    });

    it('throws when parentheses are unbalanced', () => {
        expect(() => parseTree('(1 2')).toThrow(TreeParseError);
    });

    it('throws when tokens are missing', () => {
        expect(() => parseTree('')).toThrow('Введите дерево в виде текстового выражения.');
    });

    it('parses nested siblings in (1 (2 (4) 3))', () => {
        const tree = parseTree('(1 (2 (4) 3))');

        expect(tree.value).toBe('1');
        expect(tree.children.map((node) => node.value)).toEqual(['2', '3']);
        expect(tree.children[0].children.map((node) => node.value)).toEqual(['4']);
        expect(tree.children[1].children).toHaveLength(0);
    });
});
