import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { LINKS } from './data/profile';

describe('Portfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.add('dark');
  });

  it('renders Miguel Canalejas profile in Spanish by default with key external links', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Miguel Canalejas de la Cruz' })).toBeInTheDocument();
    expect(screen.getByText('En qué aporto valor')).toBeInTheDocument();
    expect(screen.getByText('Capgemini Engineering')).toBeInTheDocument();
    expect(
      screen.getByText('Microsoft Certified: Azure Fundamentals (AZ-900)')
    ).toBeInTheDocument();

    const linkedInLinks = screen.getAllByRole('link', { name: /LinkedIn/i });
    expect(linkedInLinks.some((el) => el.getAttribute('href') === LINKS.linkedin)).toBe(true);

    const credlyLink = screen.getByRole('link', { name: /Credly/i });
    expect(credlyLink).toHaveAttribute('href', LINKS.credlyAz900);
  });

  it('switches language between Spanish and English', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Experiencia profesional')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Cambiar idioma a inglés/i }));

    expect(screen.getByText('Professional experience')).toBeInTheDocument();
    expect(screen.getByText('Where I add value')).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  it('toggles between dark and light theme', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(true);

    await user.click(screen.getByRole('button', { name: /Cambiar a modo claro/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    await user.click(screen.getByRole('button', { name: /Cambiar a modo oscuro/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('switches interactive tabs in the hero system overview card', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Entorno Multi-clúster & Geo-redundancia')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'python-ops' }));
    expect(screen.getByText('Tooling Interno & Ejecución Autónoma')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'core-4g5g' }));
    expect(screen.getByText('Validación de Core Network (Java)')).toBeInTheDocument();
  });
});
