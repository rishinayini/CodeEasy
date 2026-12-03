import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '../pages/LoginPage';
import { renderWithProviders } from '../test-utils';

function renderLogin() {
  return renderWithProviders(<LoginPage />, {
    route: '/login',
    path: '/login',
    extraRoutes: [{ path: '/problems', element: <h1>Main page</h1> }],
  });
}

describe('LoginPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows an error when the phone number is empty', async () => {
    renderLogin();
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Phone number is required.');
    expect(screen.getByLabelText(/phone number/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows an error when the number does not start with +254', async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/phone number/i), '0712345678');
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/country code \+254/);
  });

  it('rejects a valid-looking number that is not the mock account', async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/phone number/i), '+254700000000');
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/isn't registered/);
    expect(screen.queryByRole('heading', { name: 'Main page' })).not.toBeInTheDocument();
  });

  it('logs in with the mock number, saves it and redirects to the main page', async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/phone number/i), '+254712345678');
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByRole('heading', { name: 'Main page' })).toBeInTheDocument();
    expect(localStorage.getItem('codeeasy.auth.phone')).toBe('+254712345678');
  });

  it('clears the error once the user edits the field', async () => {
    renderLogin();
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText(/phone number/i), '+');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
