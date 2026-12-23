import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

function fillForm(confirmPassword = 'sample-password') {
  const values = {
    Nom: 'Example',
    Prénom: 'Taylor',
    Age: '25',
    'Num. de tél': '00000000',
    'Adresse e-mail': 'test@example.com',
    'Mot de passe': 'sample-password',
    'Confirmation du mot de passe': confirmPassword,
  };
  Object.entries(values).forEach(([label, value]) => {
    fireEvent.change(screen.getByPlaceholderText(label), { target: { value } });
  });
}

test('enables submission after all fields are filled and accepts matching passwords', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: '...' })).toBeDisabled();

  fillForm();

  const submit = screen.getByRole('button', { name: 'Soumettre' });
  expect(submit).toBeEnabled();
  fireEvent.click(submit);
  expect(submit).toHaveTextContent('Soumettre');
});

test('shows correction state for mismatched passwords and resets when corrected', () => {
  render(<App />);
  fillForm('different-password');

  fireEvent.click(screen.getByRole('button', { name: 'Soumettre' }));
  expect(screen.getByRole('button', { name: ':(' })).toBeEnabled();

  fireEvent.change(screen.getByPlaceholderText('Confirmation du mot de passe'), {
    target: { value: 'sample-password' },
  });
  expect(screen.getByRole('button', { name: 'Soumettre' })).toBeEnabled();
});
