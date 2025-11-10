import { act, renderHook } from '@testing-library/react';
import type { ChangeEvent } from 'react';
import { describe, expect, it } from 'vitest';
import { useTreeVisualization } from '../useTreeVisualization';

describe('useTreeVisualization', () => {
    const DEFAULT_SAMPLE = '(1 (2 (4 5 6 (7) 108 (9)) 3))';

    it('initializes with the default sample', () => {
        const { result } = renderHook(() => useTreeVisualization());
        expect(result.current.inputValue).toBe(DEFAULT_SAMPLE);
        expect(result.current.renderedTree).toBe('');
        expect(result.current.error).toBeNull();
    });

    it('visualizes a valid tree correctly', () => {
        const { result } = renderHook(() => useTreeVisualization());
        act(() => result.current.visualize());

        expect(result.current.error).toBeNull();
        expect(result.current.renderedTree).toContain('1');
        expect(result.current.renderedTree).toContain('2');
        expect(result.current.renderedTree).toContain('3');
    });

    it('handles invalid input with unbalanced parentheses', () => {
        const { result } = renderHook(() => useTreeVisualization());
        act(() => {
            const event = { target: { value: '(1 2' } } as ChangeEvent<HTMLTextAreaElement>;
            result.current.handleInputChange(event);
        });
        act(() => result.current.visualize());

        expect(result.current.renderedTree).toBe('');
        expect(result.current.error).toMatch(/скобки/i);
    });

    it('handles empty input', () => {
        const { result } = renderHook(() => useTreeVisualization());
        act(() => {
            const event = { target: { value: '' } } as ChangeEvent<HTMLTextAreaElement>;
            result.current.handleInputChange(event);
        });
        act(() => result.current.visualize());

        expect(result.current.renderedTree).toBe('');
        expect(result.current.error).toMatch(/введите дерево/i);
    });

    it('resets input to the default sample', () => {
        const { result } = renderHook(() => useTreeVisualization('1 2 3'));
        act(() => result.current.fillWithExample());

        expect(result.current.inputValue).toBe(DEFAULT_SAMPLE);
        expect(result.current.renderedTree).toBe('');
        expect(result.current.error).toBeNull();
    });

    it('updates inputValue when user types', () => {
        const { result } = renderHook(() => useTreeVisualization());
        act(() => {
            const event = { target: { value: '42' } } as ChangeEvent<HTMLTextAreaElement>;
            result.current.handleInputChange(event);
        });

        expect(result.current.inputValue).toBe('42');
    });
});
