/** @vitest-environment jsdom */
import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';
import '@testing-library/jest-dom/vitest';

test('add and clear todo', () => {
    render(<App />);

    // Fill inputs
    fireEvent.change(screen.getByPlaceholderText('Description'), { target: { value: 'Go to coffee' } });
    fireEvent.change(screen.getByPlaceholderText('Date'), { target: { value: '29.12.2023' } });
    fireEvent.change(screen.getByPlaceholderText('Status'), { target: { value: 'Open' } });

    // Click Add
    fireEvent.click(screen.getByText('Add'));

    // Verify added
    const table = screen.getByRole('table');
    expect(table).toHaveTextContent('Go to coffee');

    // Click Clear
    fireEvent.click(screen.getByText('Clear'));

    // Verify empty
    expect(table).not.toHaveTextContent('Go to coffee');
});