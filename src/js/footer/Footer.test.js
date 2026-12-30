import React from 'react';
import { render } from '@testing-library/react';
import Footer from './Footer';

let container;

beforeEach(() => {
  ({ container } = render(<Footer />));
});

it('renders without crashing', () => {});

it('renders the footer', () => {
  expect(container.querySelectorAll('.footer').length).toBe(1);
});

it('renders the footer text', () => {
  expect(container.querySelectorAll('.footer-text').length).toBe(1);
});

it('renders the footer button', () => {
  expect(container.querySelectorAll('.footer-button').length).toBe(1);
});
