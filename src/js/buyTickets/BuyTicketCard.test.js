import React from 'react';
import { render } from '@testing-library/react';
import BuyTicketCard from './BuyTicketCard';

let container;

beforeEach(() => {
  ({ container } = render(
    <BuyTicketCard title="Students" price="$5" fee="$2.00" />,
  ));
});

it('renders without crashing', () => {});

it('renders the title', () => {
  expect(container.querySelectorAll('.card-title').length).toBe(1);
});

it('renders the price', () => {
  expect(container.querySelectorAll('.card-price').length).toBe(1);
});

it('renders the fee', () => {
  expect(container.querySelectorAll('.card-fee').length).toBe(1);
});

it('renders the button', () => {
  expect(container.querySelectorAll('.card-button').length).toBe(1);
});
