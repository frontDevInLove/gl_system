import type { FC, PropsWithChildren } from 'react';
import styles from './Alert.module.scss';

/**
 * - Пропсы предупреждения с необязательным переопределением класса.
 */
type AlertProps = PropsWithChildren<{ className?: string }>;

/**
 * - Компонент для отображения сообщения об ошибке или подсказки пользователю.
 */
export const Alert: FC<AlertProps> = ({ className, children }) => {
    const classes = [styles.alert, className].filter(Boolean).join(' ');
    return <div className={classes}>{children}</div>;
};
