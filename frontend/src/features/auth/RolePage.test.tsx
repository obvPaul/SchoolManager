import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApiError } from '@/lib/api';
import { renderWithAuth, testProfile } from '@/test/renderWithAuth';
import { RolePage } from './RolePage';

describe('RolePage', () => {
  it('offers teacher and student', () => {
    renderWithAuth(<RolePage />, { auth: { profile: testProfile(null) }, route: '/role' });

    expect(screen.getByRole('heading', { name: 'Lehrer' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Schüler' })).toBeInTheDocument();
  });

  it('saves the chosen role', async () => {
    const { auth } = renderWithAuth(<RolePage />, {
      auth: { profile: testProfile(null) },
      route: '/role',
    });

    await userEvent.click(screen.getByRole('button', { name: 'Als Schüler fortfahren' }));

    expect(auth.chooseRole).toHaveBeenCalledWith('student');
  });

  it('shows the error when the role is already set', async () => {
    const chooseRole = vi
      .fn()
      .mockRejectedValue(new ApiError(409, 'role_already_set', 'Deine Rolle ist schon festgelegt'));
    renderWithAuth(<RolePage />, {
      auth: { profile: testProfile(null), chooseRole },
      route: '/role',
    });

    await userEvent.click(screen.getByRole('button', { name: 'Als Lehrer fortfahren' }));

    expect(await screen.findByText('Deine Rolle ist schon festgelegt')).toBeInTheDocument();
  });
});
