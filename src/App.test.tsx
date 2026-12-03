import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import Projects from './pages/Projects';
import { projectsData, projectCategories } from './staticData';

test('renders the intro screen', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/click anywhere to start/i)).toBeInTheDocument();
});

test('every project uses a known category', () => {
  projectsData.forEach(project => {
    expect(projectCategories).toContain(project.category);
  });
});

test('projects page lists every project and filters by category and search', async () => {
  render(
    <MemoryRouter>
      <Projects />
    </MemoryRouter>
  );

  expect(await screen.findByText('Maze-Solving Robot with Dobot Arm')).toBeInTheDocument();
  expect(screen.getAllByRole('article')).toHaveLength(projectsData.length);

  // No status badges are shown.
  expect(screen.queryByText(/^(Completed|In Progress|Planned)$/)).not.toBeInTheDocument();

  // Category filter: only coursework remains.
  fireEvent.click(screen.getByRole('button', { name: /^Coursework \(ASU\)/ }));
  const courseworkCount = projectsData.filter(p => p.category === 'Coursework (ASU)').length;
  expect(screen.getAllByRole('article')).toHaveLength(courseworkCount);
  expect(screen.queryByText('Smart Factory Digital Twin – NVIDIA Omniverse')).not.toBeInTheDocument();

  // Search narrows further; clearing filters restores everything.
  fireEvent.click(screen.getByRole('button', { name: /^All projects/ }));
  fireEvent.change(screen.getByLabelText('Search projects'), { target: { value: 'dobot' } });
  expect(screen.getAllByRole('article').length).toBeGreaterThan(0);
  screen.getAllByRole('article').forEach(card => {
    expect(card.textContent?.toLowerCase()).toContain('dobot');
  });

  fireEvent.change(screen.getByLabelText('Search projects'), { target: { value: 'zzz-no-match' } });
  fireEvent.click(screen.getByRole('button', { name: /clear filters/i }));
  expect(screen.getAllByRole('article')).toHaveLength(projectsData.length);
});
