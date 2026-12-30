import React from 'react';
import { render } from '@testing-library/react';
import Navigation from './Navigation';

let container;

beforeEach(() => {
  ({ container } = render(<Navigation />));
});

it('renders without crashing', () => {});

it('renders the button', () => {
  expect(container.querySelectorAll('button').length).toBe(1);
});

it('renders the title', () => {
  expect(container.querySelectorAll('#nav-brand').length).toBe(1);
});

it('renders the date', () => {
  expect(container.querySelectorAll('#nav-date').length).toBe(1);
});

it('renders the tabs', () => {
  expect(container.querySelectorAll('#nav-text').length).toBeGreaterThanOrEqual(
    1,
  );
});
