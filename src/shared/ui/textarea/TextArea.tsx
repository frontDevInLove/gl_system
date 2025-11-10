import type { FC, TextareaHTMLAttributes } from 'react';
import styles from './TextArea.module.scss';

/**
 * - Пропсы текстовой области с дополнительными подсказками и подписями.
 */
type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    hint?: string;
};

/**
 * - Текстовая область с подписью и вспомогательной подсказкой для пользователя.
 */
export const TextArea: FC<TextAreaProps> = ({ label, hint, className, ...props }) => {
    const wrapperClass = [styles.wrapper, className].filter(Boolean).join(' ');

    return (
        <label className={wrapperClass}>
            {label && <span className={styles.label}>{label}</span>}
            <textarea className={styles.textarea} spellCheck={false} {...props} />
            {hint && <span className={styles.hint}>{hint}</span>}
        </label>
    );
};
