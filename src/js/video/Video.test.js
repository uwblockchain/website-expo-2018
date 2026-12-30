import React from 'react';
import { render } from '@testing-library/react';
import Video from './Video';

beforeEach(() => {
  render(<Video />);
});

it('renders without crashing', () => {});
