import React from 'react';
import { render } from '@testing-library/react';
import Schedule from './Schedule';

let container;

beforeEach(() => {
  ({ container } = render(<Schedule />));
});

it('renders without crashing', () => {});

it('renders at least one item', () => {
  expect(container.querySelectorAll('img').length).toBeGreaterThanOrEqual(1);
});
