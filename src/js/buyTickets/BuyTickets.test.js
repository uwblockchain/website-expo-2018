import React from 'react';
import { render } from '@testing-library/react';
import BuyTickets from './BuyTickets';

let container;

beforeEach(() => {
  ({ container } = render(<BuyTickets />));
});

it('renders without crashing', () => {});

it('renders the three ticket buttons', () => {
  expect(container.querySelectorAll('.card').length).toBe(3);
});
