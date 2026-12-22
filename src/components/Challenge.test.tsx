import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Challenge from "./Challenge";

const blocksInOrder = (order: string) =>
    order.split('').map((id) => ({ id, image: `${id}.jpg`, name: `Block ${id}` }));

const checkChain = () =>
    fireEvent.click(screen.getByRole('button', { name: /check my chain/i }));

describe('Challenge', () => {
    test('gives no verdict, flag or method before the player acts', () => {
        render(<Challenge />);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(screen.queryByText(/FLAG\{/)).not.toBeInTheDocument();
        expect(screen.queryByText(/steganography/i)).not.toBeInTheDocument();
    });

    test('says the chain is still broken when a wrong order is checked', () => {
        render(<Challenge />);
        checkChain();
        expect(screen.getByRole('status')).toHaveTextContent(/still broken/i);
        expect(screen.queryByText(/FLAG\{/)).not.toBeInTheDocument();
    });

    test('shows the flag only once the correct order is checked', () => {
        render(<Challenge initialBlocks={blocksInOrder('137594628')} />);
        expect(screen.queryByText(/FLAG\{/)).not.toBeInTheDocument();
        checkChain();
        expect(screen.getByText('FLAG{250:champic}')).toBeInTheDocument();
    });

    test('reveals hints one at a time, on request', () => {
        render(<Challenge />);
        expect(screen.queryAllByRole('listitem')).toHaveLength(0);
        for (let shown = 1; shown <= 5; shown++) {
            fireEvent.click(screen.getByRole('button', { name: /hint/i }));
            const hints = screen.getAllByRole('listitem');
            expect(hints).toHaveLength(shown);
            expect(hints[shown - 1]).toHaveFocus();
        }
        expect(screen.queryByRole('button', { name: /hint/i })).not.toBeInTheDocument();
    });
})
