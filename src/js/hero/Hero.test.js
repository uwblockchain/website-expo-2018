import React from 'react';
import { render } from '@testing-library/react';
import Hero from './Hero';

let container;

beforeEach(() => {
  ({ container } = render(<Hero />));
});

it('renders without crashing', () => {});

it('renders the hero image', () => {
  expect(container.querySelectorAll('.hero-image').length).toBe(1);
});

it('renders the hero text', () => {
  expect(container.querySelectorAll('.hero-text').length).toBe(1);
});

it('renders the title image', () => {
  expect(container.querySelectorAll('#title-img').length).toBe(1);
});

it('renders the hero tagline', () => {
  expect(container.querySelectorAll('#hero-tagline').length).toBe(1);
});

it('renders at least one hero button', () => {
  expect(container.querySelectorAll('.btn-hero').length).toBeGreaterThanOrEqual(
    1,
  );
});

it('renders the hero bottom', () => {
  expect(container.querySelectorAll('.hero-bottom').length).toBe(1);
});
