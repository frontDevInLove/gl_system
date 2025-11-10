import { parseTree } from '@/shared/lib/tree/parseTree';
import { renderTextTree } from '@/shared/lib/tree/renderTextTree';
import { TreeParseError } from '@/shared/types/tree';
import { type ChangeEvent, useCallback, useState } from 'react';

/**
 * - Дефолтное значение для ввода.
 */
const DEFAULT_SAMPLE = '(1 (2 (4 5 6 (7) 108 (9)) 3))';

/**
 * - Результат вызова хука, который управляет вводом пользователя и запуском визуализации дерева.
 */
interface UseTreeVisualizationResult {
    inputValue: string;
    renderedTree: string;
    error: string | null;
    visualize: () => void;
    handleInputChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
    fillWithExample: () => void;
    sampleInput: string;
}

/**
 * - Хук управляет вводом пользователя и запуском визуализации дерева.
 */
export const useTreeVisualization = (initialInput = DEFAULT_SAMPLE): UseTreeVisualizationResult => {
    const [inputValue, setInputValue] = useState(initialInput);
    const [renderedTree, setRenderedTree] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = useCallback((event: ChangeEvent<HTMLTextAreaElement>) => {
        setInputValue(event.target.value);
    }, []);

    const visualize = useCallback(() => {
        try {
            // Парсим текстовое представление и строим ASCII-дерево одной операцией.
            const tree = parseTree(inputValue);
            const ascii = renderTextTree(tree);
            setRenderedTree(ascii);
            setError(null);
        } catch (err) {
            if (err instanceof TreeParseError) {
                setError(err.message);
            } else {
                setError('Не удалось обработать ввод. Проверьте корректность данных.');
            }
            setRenderedTree('');
        }
    }, [inputValue]);

    const fillWithExample = useCallback(() => {
        setInputValue(DEFAULT_SAMPLE);
        setError(null);
        setRenderedTree('');
    }, []);

    return {
        inputValue,
        renderedTree,
        error,
        visualize,
        handleInputChange,
        fillWithExample,
        sampleInput: DEFAULT_SAMPLE,
    };
};
