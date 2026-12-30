import React from 'react';
import { render } from '@testing-library/react';
import SpeakerModalContent from './SpeakerModalContent';
import speakerImg from '../../img/speakers/ahmad-alkabra.jpg';

const SpeakerTest = () => (
  <SpeakerModalContent
    img={speakerImg}
    job={<p>TEST JOB</p>}
    name={<b>TEST NAME</b>}
    body={<p>TEST BODY</p>}
  />
);

let container;

beforeEach(() => {
  ({ container } = render(<SpeakerTest />));
});

it('renders without crashing', () => {});

it('renders the image', () => {
  expect(container.querySelectorAll('.speaker-image').length).toBe(1);
});

it('renders the icons', () => {
  expect(container.querySelectorAll('.speaker-icons').length).toBe(1);
});

it('renders the name', () => {
  expect(container.querySelectorAll('.speaker-name').length).toBe(1);
});

it('renders the body', () => {
  expect(container.querySelectorAll('.speaker-body').length).toBe(1);
});
