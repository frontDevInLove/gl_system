import type { TreeNode } from '@/shared/types/tree';
import { TreeParseError } from '@/shared/types/tree';

type Token = string;

const tokenize = (text: string): Token[] =>
    text.replace(/\(/g, ' ( ').replace(/\)/g, ' ) ').trim().split(/\s+/).filter(Boolean);

const validateParentheses = (text: string): void => {
    let balance = 0;

    for (const char of text) {
        if (char === '(') {
            balance++;
            continue;
        }

        if (char === ')') {
            balance--;
            if (balance < 0) {
                throw new TreeParseError('Обнаружена лишняя закрывающая скобка.');
            }
        }
    }

    if (balance !== 0) {
        throw new TreeParseError('Скобки не сбалансированы.');
    }
};

const parseForest = (tokens: Token[]): TreeNode[] => {
    const state = { index: 0 };

    const parseList = (): TreeNode[] => {
        const nodes: TreeNode[] = [];

        while (state.index < tokens.length) {
            const token = tokens[state.index];

            if (token === ')') {
                state.index++;
                break;
            }

            if (token === '(') {
                state.index++;
                const children = parseList();

                if (nodes.length === 0) {
                    nodes.push(...children);
                    continue;
                }

                const parent = nodes[nodes.length - 1];
                // Добавляем найденных детей к последнему объявленному родителю.
                parent.children.push(...children);
                continue;
            }

            // Каждый текстовый токен превращаем в узел без детей.
            nodes.push({ value: token, children: [] });
            state.index++;
        }

        return nodes;
    };

    const forest = parseList();

    if (state.index !== tokens.length) {
        throw new TreeParseError('Во входных данных присутствуют лишние токены.');
    }

    return forest;
};

/**
 * - Преобразует текстовое выражение дерева в иерархию узлов с базовой валидацией.
 */
export const parseTree = (input: string): TreeNode => {
    const normalized = input.replace(/\s+/g, ' ').trim();
    if (!normalized.length) {
        throw new TreeParseError('Введите дерево в виде текстового выражения.');
    }

    validateParentheses(normalized);

    const tokens = tokenize(`(${normalized})`);
    const forest = parseForest(tokens);

    if (!forest.length) {
        throw new TreeParseError('Во входных данных не обнаружены узлы.');
    }

    if (forest.length === 1) {
        return forest[0];
    }

    return {
        value: '',
        children: forest,
    };
};
