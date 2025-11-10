/**
 * - Узел дерева с текстовым значением и списком дочерних элементов.
 */
export type TreeNode = {
    value: string;
    children: TreeNode[];
};

/**
 * - Кастомная ошибка, сигнализирующая о некорректном формате дерева.
 */
export class TreeParseError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'TreeParseError';
    }
}
