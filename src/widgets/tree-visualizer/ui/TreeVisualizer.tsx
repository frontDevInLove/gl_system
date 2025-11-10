import { useTreeVisualization } from '@/features/tree-visualization';
import { Alert } from '@/shared/ui/alert/Alert';
import { Button } from '@/shared/ui/button/Button';
import { Panel } from '@/shared/ui/panel/Panel';
import { TextArea } from '@/shared/ui/textarea/TextArea';
import styles from './TreeVisualizer.module.scss';
import type { FC } from 'react';

/**
 * - Виджет связывает ввод пользователя с визуализацией дерева и выводом ошибок.
 */
export const TreeVisualizer: FC = () => {
    const { inputValue, renderedTree, error, visualize, handleInputChange, fillWithExample, sampleInput } =
        useTreeVisualization();

    // Показываем плейсхолдер до первой успешной отрисовки.
    const showPlaceholder = !renderedTree;

    return (
        <Panel title='TreeRender'>
            <div className={styles.wrapper}>
                <TextArea
                    label='Ввод дерева'
                    hint='Каждый узел записывается значением, дочерние элементы располагаются внутри скобок'
                    value={inputValue}
                    onChange={handleInputChange}
                    placeholder={sampleInput}
                    rows={10}
                />

                <div className={styles.actionBar}>
                    <Button
                        type='button'
                        variant='secondary'
                        onClick={fillWithExample}
                        disabled={inputValue === sampleInput}
                    >
                        Сбросить к примеру
                    </Button>
                    <Button type='button' onClick={visualize}>
                        Отрисовать
                    </Button>
                </div>

                {error && <Alert>{error}</Alert>}

                <div>
                    <h3>Результат</h3>
                    <pre className={`${styles.output} ${showPlaceholder ? styles.placeholder : ''}`} aria-live='polite'>
                        {renderedTree || 'Результат появится после запуска визуализации.'}
                    </pre>
                </div>
            </div>
        </Panel>
    );
};
