import { fireEvent, render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

const country = {
  name: 'United States',
  capital: 'Washington D.C.',
  emoji: '🇺🇸',
  code: 'US',
  currency: 'USD',
  phone: '1',
};

function mockGraphQL(payload) {
  const fetch = vi.fn(async () => Response.json(payload));
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

beforeEach(() => {
  window.history.replaceState({}, '', '/');
});

test('shows the countries returned by GraphQL', async () => {
  mockGraphQL({ data: { countries: [country] } });
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Countries' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: /United States/ })).toBeInTheDocument();
});

test('renders the home page even when there are no countries', async () => {
  mockGraphQL({ data: { countries: [] } });
  render(<App />);

  await waitForElementToBeRemoved(() => screen.queryByText('Loading...'));
  expect(screen.getByRole('heading', { name: 'Countries' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument();
});

test('shows GraphQL errors on the home page', async () => {
  mockGraphQL({ errors: [{ message: 'Could not load countries' }] });
  render(<App />);

  expect(await screen.findByText('Error: Could not load countries')).toBeInTheDocument();
});

test('looks up an uppercase country code on the query page', async () => {
  const fetch = mockGraphQL({ data: { country } });
  window.history.replaceState({}, '', '/query');
  render(<App />);

  fireEvent.change(screen.getByLabelText('Country Code:'), { target: { value: 'us' } });
  fireEvent.click(screen.getByRole('button', { name: 'Query Country' }));

  expect(await screen.findByRole('heading', { name: /United States/ })).toBeInTheDocument();
  expect(JSON.parse(fetch.mock.calls[0][1].body).variables).toEqual({ code: 'US' });
});
