import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import Navbar from './Navbar';

test('opens and closes the information modal from the navigation', () => {
  const portalRoot = document.createElement('div');
  portalRoot.id = 'modal-root';
  document.body.appendChild(portalRoot);

  const { unmount } = render(<Navbar />);
  fireEvent.click(screen.getByRole('button', { name: 'logout' }));

  expect(screen.getByText(/human immunodeficiency viruses/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'View more' }));
  expect(screen.queryByText(/human immunodeficiency viruses/i)).not.toBeInTheDocument();

  unmount();
  portalRoot.remove();
});
