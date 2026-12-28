import { render, screen } from '@testing-library/react';

import ProjectTile from '@/components/ui/ProjectTile';
import { LanguageProvider } from '@/context/LanguageContext';
import { DICTIONARY } from '@/data/i18n/dictionary';
import { education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import About from './About';
import Contact from './Contact';
import Education from './Education';
import Experience from './Experience';
import PassportPage from './PassportPage';

const JUSTIFIED = ['md:text-justify', 'md:hyphens-auto'];
const isJustified = (el: Element | null) =>
  !!el && JUSTIFIED.every((name) => el.classList.contains(name));

describe('justified text', () => {
  it('justifies the whole About text: the lead and every paragraph', () => {
    render(<About />);
    for (const paragraph of profile.bio) {
      expect(isJustified(screen.getByText(paragraph)), paragraph.slice(0, 30)).toBe(true);
    }
  });

  it('justifies Experience: summaries, bullet lists and stack lines, not the headings or dates', () => {
    const { container } = render(<Experience />);
    for (const entry of experiences) {
      expect(isJustified(screen.getByText(entry.summary))).toBe(true);
      expect(isJustified(screen.getByText(entry.highlights[0]).closest('ul'))).toBe(true);
      if (entry.stack) {
        expect(isJustified(screen.getByText(entry.stack.join(' · ')))).toBe(true);
      }
    }
    for (const heading of container.querySelectorAll('h3')) {
      expect(isJustified(heading)).toBe(false);
    }
    for (const date of container.querySelectorAll('p.font-mono')) {
      expect(isJustified(date)).toBe(false);
    }
  });

  it('justifies every part of a project: problem, solution, outcome and stack', () => {
    for (const project of projects) {
      const { unmount } = render(
        <LanguageProvider>
          <ProjectTile project={project} dimmed={false} />
        </LanguageProvider>,
      );
      expect(isJustified(screen.getByText(project.problem)), project.id).toBe(true);
      expect(isJustified(screen.getByText(project.solution)), project.id).toBe(true);
      if (project.outcome) expect(isJustified(screen.getByText(project.outcome))).toBe(true);
      expect(isJustified(screen.getByText(project.stack.join(' · ')))).toBe(true);
      unmount();
    }
  });

  it('justifies the degree line and its highlights in Education', () => {
    render(<Education />);
    const degree = education[0];
    // The institution also appears on certificates, so find the line by the heading above it.
    expect(isJustified(screen.getByText(degree.degree).nextElementSibling)).toBe(true);
    for (const highlight of degree.highlights ?? []) {
      expect(isJustified(screen.getByText(highlight).closest('ul'))).toBe(true);
    }
  });

  it('justifies the Contact paragraphs', () => {
    render(<Contact />);
    expect(isJustified(screen.getByText(DICTIONARY.en.fastestWay))).toBe(true);
    expect(isJustified(screen.getByText(DICTIONARY.en.directEmailNotice))).toBe(true);
  });

  it('never justifies below md: a phone column is too narrow to keep the gaps even', () => {
    render(<About />);
    for (const paragraph of profile.bio) {
      const classes = screen.getByText(paragraph).className.split(/\s+/);
      expect(classes).not.toContain('text-justify');
      expect(classes).not.toContain('hyphens-auto');
    }
  });
});

describe('the passport page', () => {
  it('has no machine-readable "P<NAME<<<" line: readers took it for a glitch', () => {
    const { container } = render(<PassportPage />);
    expect(container.textContent).not.toMatch(/P<[A-Z]/);
    expect(container.textContent).not.toContain('<<');
  });
});
