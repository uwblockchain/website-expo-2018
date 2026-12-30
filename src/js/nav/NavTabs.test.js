import React from 'react';
import { render } from '@testing-library/react';
import NavTabs from './NavTabs';

let container;

beforeEach(() => {
  ({ container } = render(<NavTabs />));
});

it('renders without crashing', () => {});

it('renders at least 1 tab', () => {
  expect(container.querySelectorAll('#nav-text').length).toBeGreaterThanOrEqual(
    1,
  );
});
