import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fetchProblems } from '../services/codeforces';
import { renderApp } from '../test-utils';

// Mock the API layer so tests never hit the network.
jest.mock('../services/codeforces', () => ({ fetchProblems: jest.fn() }));

const problems = [
  { id: '4A', contestId: 4, index: 'A', name: 'Watermelon', rating: 800, tags: ['math', 'brute force'], solvedCount: 300000, url: 'https://codeforces.com/problemset/problem/4/A' },
  { id: '71A', contestId: 71, index: 'A', name: 'Way Too Long Words', rating: 800, tags: ['strings'], solvedCount: 250000, url: 'https://codeforces.com/problemset/problem/71/A' },
  { id: '231A', contestId: 231, index: 'A', name: 'Team', rating: 800, tags: ['brute force', 'greedy'], solvedCount: 240000, url: 'https://codeforces.com/problemset/problem/231/A' },
];

function signIn() {
  localStorage.setItem('codeeasy.auth.phone', '+254712345678');
}

describe('MainPage', () => {
  beforeEach(() => {
    localStorage.clear();
    fetchProblems.mockReset();
  });

  it('redirects to the login page when signed out', () => {
    fetchProblems.mockResolvedValue(problems);
    renderApp('/problems');
    expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument();
  });

  it('shows a loading state, then the list from the API', async () => {
    signIn();
    fetchProblems.mockResolvedValue(problems);
    renderApp('/problems');

    expect(screen.getByRole('status')).toHaveTextContent(/loading problems/i);
    expect(await screen.findByText('Way Too Long Words')).toBeInTheDocument();
    expect(screen.getByText('3 problems')).toBeInTheDocument();
  });

  it('filters the list as the user types', async () => {
    signIn();
    fetchProblems.mockResolvedValue(problems);
    renderApp('/problems');
    await screen.findByText('Way Too Long Words');

    await userEvent.type(screen.getByRole('searchbox', { name: /search problems/i }), 'team');

    const list = screen.getByRole('list', { name: 'Problems' });
    expect(screen.getByText('1 problem')).toBeInTheDocument();
    expect(list).toHaveTextContent('Team');
    expect(list).not.toHaveTextContent('Way Too Long Words');
  });

  it('shows an empty message when nothing matches', async () => {
    signIn();
    fetchProblems.mockResolvedValue(problems);
    renderApp('/problems');
    await screen.findByText('Way Too Long Words');

    await userEvent.type(screen.getByRole('searchbox', { name: /search problems/i }), 'zzz');
    expect(screen.getByText(/no problems match/i)).toBeInTheDocument();
  });

  it('shows an error state with a working retry button', async () => {
    signIn();
    fetchProblems.mockRejectedValueOnce(new Error('Network down')).mockResolvedValueOnce(problems);
    renderApp('/problems');

    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await userEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(await screen.findByText('Way Too Long Words')).toBeInTheDocument();
  });

  it('opens the detail page when an item is clicked, and returns via the back link', async () => {
    signIn();
    fetchProblems.mockResolvedValue(problems);
    renderApp('/problems');

    await userEvent.click(await screen.findByRole('link', { name: /way too long words/i }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Way Too Long Words' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /open problem/i })).toHaveAttribute(
      'href',
      'https://codeforces.com/problemset/problem/71/A',
    );

    await userEvent.click(screen.getByRole('link', { name: /back to problems/i }));
    expect(await screen.findByRole('searchbox', { name: /search problems/i })).toBeInTheDocument();
  });
});
