import type { TreeNode } from '@/shared/types/tree';

const BRANCH = '├─ ';
const LAST_BRANCH = '└─ ';
const VERTICAL = '│  ';
const EMPTY = '   ';

const renderNode = (node: TreeNode, prefix: string, isLast: boolean, lines: string[]): void => {
    const connector = isLast ? LAST_BRANCH : BRANCH;
    lines.push(`${prefix}${connector}${node.value}`);

    const nextPrefix = `${prefix}${isLast ? EMPTY : VERTICAL}`;

    node.children.forEach((child, index) => {
        const childIsLast = index === node.children.length - 1;
        renderNode(child, nextPrefix, childIsLast, lines);
    });
};

/**
 * - Формирует ASCII-представление дерева для последующего вывода в интерфейсе.
 */
export const renderTextTree = (root: TreeNode): string => {
    if (root.value === '' && root.children.length) {
        // Пустой корень служит контейнером: выводим только дочерние ветки.
        const lines: string[] = [];
        root.children.forEach((child, index) => {
            const isLast = index === root.children.length - 1;
            renderNode(child, '', isLast, lines);
        });
        return lines.join('\n');
    }

    if (root.children.length === 0) {
        return root.value;
    }

    const lines: string[] = [root.value];
    root.children.forEach((child, index) => {
        const isLast = index === root.children.length - 1;
        renderNode(child, '', isLast, lines);
    });

    return lines.join('\n');
};
