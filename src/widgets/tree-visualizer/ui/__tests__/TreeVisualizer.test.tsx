import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TreeVisualizer } from '../TreeVisualizer';

describe('TreeVisualizer', () => {
    it('shows placeholder before first visualization', () => {
        render(<TreeVisualizer />);
        const output = screen.getByText(/результат появится после запуска визуализации/i);
        expect(output).toBeInTheDocument();
    });

    it('disables "Сбросить к примеру" button when input equals default', () => {
        render(<TreeVisualizer />);
        const resetButton = screen.getByRole('button', { name: /сбросить к примеру/i });
        expect(resetButton).toBeDisabled();
    });

    it('enables "Сбросить к примеру" button when input is modified', () => {
        render(<TreeVisualizer />);
        const textarea = screen.getByLabelText(/ввод дерева/i);
        const resetButton = screen.getByRole('button', { name: /сбросить к примеру/i });

        fireEvent.change(textarea, { target: { value: '(1 2 3)' } });
        expect(resetButton).not.toBeDisabled();
    });

    it('displays an Alert when input is invalid', () => {
        render(<TreeVisualizer />);
        const textarea = screen.getByLabelText(/ввод дерева/i);
        const visualizeButton = screen.getByRole('button', { name: /отрисовать/i });

        fireEvent.change(textarea, { target: { value: '(1 2' } }); // несбалансированные скобки
        fireEvent.click(visualizeButton);

        const alert = screen.getByText(/скобки не сбалансированы/i);
        expect(alert).toBeInTheDocument();
    });

    it('renders ASCII tree in <pre> after visualization', () => {
        render(<TreeVisualizer />);
        const textarea = screen.getByLabelText(/ввод дерева/i);
        const visualizeButton = screen.getByRole('button', { name: /отрисовать/i });

        fireEvent.change(textarea, { target: { value: '(1 (2 3))' } });
        fireEvent.click(visualizeButton);

        const candidates = screen.getAllByText(/1/);

        const pre = candidates.find((el) => el.tagName.toLowerCase() === 'pre');
        expect(pre).toBeDefined();
        expect(pre).toHaveTextContent(/1/);
        expect(pre).toHaveTextContent(/2/);
        expect(pre).toHaveTextContent(/3/);
    });
});
