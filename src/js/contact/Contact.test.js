import React from 'react';
import { render } from '@testing-library/react';
import Contact from './Contact';

let container;

beforeEach(() => {
  ({ container } = render(<Contact />));
});

it('renders without crashing', () => {});

it('renders the form', () => {
  expect(container.querySelectorAll('#gform').length).toBe(1);
});

it('renders the submit button', () => {
  expect(container.querySelectorAll('#contact-form-submit').length).toBe(1);
});
