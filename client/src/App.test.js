import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => ({
  post: jest.fn(),
}));

global.IS_REACT_ACT_ENVIRONMENT = true;

let container;
let root;

const mountApp = () => {
  root.render(<App />);
};

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  axios.post.mockReset();
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
  container.remove();
  container = null;
});

test('renders Aman Bhatt profile, navigation landmarks, and all core sections', () => {
  act(() => {
    mountApp();
  });

  expect(container.textContent).toContain('Aman Bhatt');
  expect(container.textContent).toContain('Frontend Engineer | Software Engineer');
  expect(container.querySelectorAll('#about .floating-box .icon')).toHaveLength(12);
  expect(container.querySelectorAll('#skills .floating-box .icon')).toHaveLength(0);
  expect(container.querySelectorAll('#skills .skill-chip .skill-chip-icon').length).toBeGreaterThanOrEqual(30);

  const requiredIds = [
    'home',
    'about',
    'skills',
    'experience',
    'project',
    'service',
    'hire',
    'education',
    'certifications',
    'contact',
  ];
  requiredIds.forEach((id) => {
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  });
});

test('renders all five work experience entries separately in reverse chronological order', () => {
  act(() => {
    mountApp();
  });

  const experienceItems = container.querySelectorAll('#experience .timeline-item');
  expect(experienceItems).toHaveLength(5);

  const companies = Array.from(experienceItems).map(
    (item) => item.querySelector('.experience-company')?.textContent?.trim()
  );
  expect(companies).toEqual([
    'Stitchy',
    'Pearls & Kashmir',
    'FormeDecor',
    'BDS Services',
    'TheWAcademy',
  ]);
});

test('preserves all existing projects and includes new featured and additional projects', () => {
  act(() => {
    mountApp();
  });

  const cards = container.querySelectorAll('#project .project-card');
  expect(cards).toHaveLength(17);

  const text = container.querySelector('#project').textContent;
  [
    'FormeDecor',
    'Stitchy',
    'Pearls & Kashmir',
    'BDS Services',
    'TheWAcademy',
    'Marketplace Image Converter',
    'Bhikham Food',
    'LetItWe Tech',
    'Personal Developer Portfolio',
    'VisionaryArt Technologies Pvt Ltd',
    'ReserveIt',
    'BlogHouse',
    'GymFluencer',
    'Developer Portfolio',
    'Picture-in-Picture',
    'Simple Portfolio',
    'Trigger - Android Application',
  ].forEach((name) => {
    expect(text).toContain(name);
  });

  const mobileFilterBtn = Array.from(container.querySelectorAll('.filter-pill')).find((btn) =>
    btn.textContent.includes('Mobile & Python')
  );
  act(() => {
    mobileFilterBtn.click();
  });
  expect(container.querySelectorAll('#project .project-card')).toHaveLength(1);
});

test('renders education, certifications, resume download, and validates contact form before submit', async () => {
  act(() => {
    mountApp();
  });

  const eduText = container.querySelector('#education').textContent;
  expect(eduText).toContain('Master of Computer Applications (MCA)');
  expect(eduText).toContain('2022 – 2026');
  expect(eduText).toContain('Bachelor of Computer Applications (BCA)');
  expect(eduText).toContain('8.56');

  const certText = container.querySelector('#certifications').textContent;
  expect(certText).toContain('Python');
  expect(certText).toContain('Udemy');
  expect(certText).toContain('October 2021');

  const resumeLink = container.querySelector('a[download="Aman-Bhatt-Resume.pdf"]');
  expect(resumeLink).not.toBeNull();
  expect(resumeLink.getAttribute('href')).toBeTruthy();

  const form = container.querySelector('.contact-form');
  expect(form).not.toBeNull();

  // Submitting empty form must trigger validation and NOT call backend API
  act(() => {
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  });
  expect(axios.post).not.toHaveBeenCalled();
  expect(container.querySelector('#contact-name').getAttribute('aria-invalid')).toBe('true');

  // Populate valid inputs using native value setter so React onChange fires
  const setNativeValue = (el, val) => {
    const prototype = Object.getPrototypeOf(el);
    const descriptor = Object.getOwnPropertyDescriptor(prototype, 'value');
    descriptor.set.call(el, val);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };

  act(() => {
    setNativeValue(container.querySelector('#contact-name'), 'Recruiter User');
    setNativeValue(container.querySelector('#contact-email'), 'recruiter@example.com');
    setNativeValue(container.querySelector('#contact-subject'), 'Frontend Engineer Role');
    setNativeValue(
      container.querySelector('#contact-message'),
      'Hello Aman, we would like to schedule an interview.'
    );
  });

  axios.post.mockResolvedValueOnce({ status: 200, data: { message: 'Email sent successfully!' } });
  await act(async () => {
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  });

  expect(axios.post).toHaveBeenCalledWith('http://localhost:3001/user/sendmail', {
    name: 'Recruiter User',
    email: 'recruiter@example.com',
    subject: 'Frontend Engineer Role',
    question: 'Hello Aman, we would like to schedule an interview.',
  });
  expect(container.querySelector('.form-status.is-success')).not.toBeNull();
});
