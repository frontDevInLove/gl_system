import type { FC, PropsWithChildren, ReactNode } from 'react';
import styles from './Panel.module.scss';

/**
 * - Набор пропсов панели с опциональным заголовком и кастомным классом.
 */
type PanelProps = PropsWithChildren<{
    title?: ReactNode;
    className?: string;
}>;

/**
 * - Контейнерный компонент панели, объединяющий заголовок и контентный блок.
 */
export const Panel: FC<PanelProps> = ({ title, className, children }) => {
    const panelClass = [styles.panel, className].filter(Boolean).join(' ');

    return (
        <section className={panelClass}>
            {title && <h2 className={styles.title}>{title}</h2>}
            <div className={styles.content}>{children}</div>
        </section>
    );
};
