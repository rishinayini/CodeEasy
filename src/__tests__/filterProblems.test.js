import { filterProblems, formatTag } from '../utils/filterProblems';

const problems = [
  { id: '4A', name: 'Watermelon', tags: ['math', 'brute force'] },
  { id: '71A', name: 'Way Too Long Words', tags: ['strings'] },
  { id: '231A', name: 'Team', tags: ['brute force', 'greedy'] },
];

describe('filterProblems', () => {
  it('returns everything for an empty query', () => {
    expect(filterProblems(problems, '')).toHaveLength(3);
  });

  it('matches names case-insensitively', () => {
    expect(filterProblems(problems, 'WATER').map((p) => p.id)).toEqual(['4A']);
  });

  it('matches problem IDs and tags', () => {
    expect(filterProblems(problems, '71a').map((p) => p.id)).toEqual(['71A']);
    expect(filterProblems(problems, 'brute').map((p) => p.id)).toEqual(['4A', '231A']);
  });

  it('applies the topic filter together with the query', () => {
    expect(filterProblems(problems, '', 'greedy').map((p) => p.id)).toEqual(['231A']);
    expect(filterProblems(problems, 'water', 'greedy')).toHaveLength(0);
  });

  it('capitalizes tags for display', () => {
    expect(formatTag('brute force')).toBe('Brute force');
  });
});
