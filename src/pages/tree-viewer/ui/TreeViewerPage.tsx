import { TreeVisualizer } from '@/widgets/tree-visualizer';
import type { FC } from 'react';
import styles from './TreeViewerPage.module.scss';

/**
 * - Страница, отвечающая за размещение виджета визуализации во вьюхе.
 */
export const TreeViewerPage: FC = () => {
    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <TreeVisualizer />
            </div>
        </main>
    );
};
