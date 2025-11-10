import type { ButtonHTMLAttributes, FC } from 'react';
import styles from './Button.module.scss';

/**
 * - Свойства кнопки с поддержкой пользовательских классов и полноширинного режима.
 */
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    isFullWidth?: boolean;
    variant?: 'primary' | 'secondary';
};

/**
 * - Базовый компонент кнопки, объединяющий стандартные стили и кастомные пропсы.
 */
export const Button: FC<ButtonProps> = ({ className, isFullWidth, variant = 'primary', ...props }) => {
    const classes = [
        variant === 'primary' ? styles.button : styles.secondary,
        isFullWidth ? styles.fullWidth : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return <button className={classes} {...props} />;
};
