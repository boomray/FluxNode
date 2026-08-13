// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders FluxNode title', () => {
    render(<App />);
    const titleElement = screen.getByText(/FluxNode/i);
    expect(titleElement).toBeInTheDocument();
});
