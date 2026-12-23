import React from 'react';
import { render, screen } from '@testing-library/react';
import Album from "./Album";

describe('Album', () => {
    test('renders genesis block link', () => {
        render(<Album />);
        const linkElement = screen.getByRole('link', { name: /Genesis Block/i });
        expect(linkElement).toBeInTheDocument();
    });

    test('renders the challenge', () => {
        render(<Album />);
        expect(screen.getByRole('button', { name: /check my chain/i })).toBeInTheDocument();
    });
})
