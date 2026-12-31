import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import InstallAppButton from './InstallAppButton';

test('shows honest instructions when a native install prompt is not available', () => {
  render(<InstallAppButton />);
  fireEvent.click(screen.getByRole('button', { name: 'Install App' }));
  expect(screen.getByRole('region', { name: 'Install myKarSahayak' })).toBeInTheDocument();
  expect(screen.getByText(/Internet access is needed/)).toBeInTheDocument();
  expect(screen.getByText(/iPhone or iPad/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('region', { name: 'Install myKarSahayak' })).not.toBeInTheDocument();
});

test('native install is triggered only on user click, not automatically', async () => {
  render(<InstallAppButton />);
  const event = new Event('beforeinstallprompt', { cancelable: true });
  event.prompt = jest.fn().mockResolvedValue({ outcome: 'accepted' });
  act(() => window.dispatchEvent(event));
  expect(event.defaultPrevented).toBe(true);
  expect(event.prompt).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Install App' }));
  await waitFor(() => expect(event.prompt).toHaveBeenCalledTimes(1));
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Install App' })).not.toBeInTheDocument());
});

test('declined install offers instructions without repeatedly prompting', async () => {
  render(<InstallAppButton />);
  const event = new Event('beforeinstallprompt', { cancelable: true });
  event.prompt = jest.fn().mockResolvedValue({ outcome: 'dismissed' });
  act(() => window.dispatchEvent(event));
  fireEvent.click(screen.getByRole('button', { name: 'Install App' }));
  await screen.findByRole('region', { name: 'Install myKarSahayak' });
  expect(event.prompt).toHaveBeenCalledTimes(1);
});

test('hide install control when running as an installed app', () => {
  const old = window.matchMedia;
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });
  try {
    render(<InstallAppButton />);
    expect(screen.queryByRole('button', { name: 'Install App' })).not.toBeInTheDocument();
  } finally { window.matchMedia = old; }
});
