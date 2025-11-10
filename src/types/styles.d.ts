/**
 * - Объявление модуля стилей для корректного импорта SCSS как объекта классов.
 */
declare module '*.module.scss' {
    const classes: Record<string, string>;
    export default classes;
}
