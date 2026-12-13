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

  it('renders Miguel Canalejas technical profile with Ericsson client, durations, and summary card', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Miguel Canalejas de la Cruz' })).toBeInTheDocument();
    expect(screen.getByText('Resumen técnico')).toBeInTheDocument();
    expect(screen.getByText('Áreas de experiencia')).toBeInTheDocument();
    expect(screen.getByText('Capgemini Engineering')).toBeInTheDocument();
    expect(screen.getByText('Proyecto en Ericsson')).toBeInTheDocument();
    expect(screen.getByText('3 años 4 meses')).toBeInTheDocument();
    expect(screen.getByText('2 años 4 meses')).toBeInTheDocument();
    expect(
      screen.getAllByText('Microsoft Certified: Azure Fundamentals (AZ-900)').length
    ).toBeGreaterThanOrEqual(1);

    expect(screen.queryByText(/off-duty/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/lurkloot/i)).not.toBeInTheDocument();

    const linkedInLinks = screen.getAllByRole('link', { name: /LinkedIn/i });
    expect(linkedInLinks.some((el) => el.getAttribute('href') === LINKS.linkedin)).toBe(true);

    const credlyLink = screen.getByRole('link', { name: /Credly/i });
    expect(credlyLink).toHaveAttribute('href', LINKS.credlyAz900);

    const tfgLink = screen.getByRole('link', { name: /Ver TFG en GitHub/i });
    expect(tfgLink).toHaveAttribute('href', LINKS.tfgRepo);
  });

  it('switches language between Spanish and English', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Experiencia profesional' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Cambiar idioma a inglés/i }));

    expect(screen.getByRole('heading', { name: 'Professional experience' })).toBeInTheDocument();
    expect(screen.getByText('Technical summary')).toBeInTheDocument();
    expect(screen.getByText('Ericsson Project')).toBeInTheDocument();
    expect(screen.getByText('3 yrs 4 mos')).toBeInTheDocument();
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
});
