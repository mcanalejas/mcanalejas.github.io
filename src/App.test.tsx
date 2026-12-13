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

  it('renders Miguel Canalejas profile in Spanish without filler projects', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Miguel Canalejas de la Cruz' })).toBeInTheDocument();
    expect(screen.getByText('Mi día a día en ingeniería')).toBeInTheDocument();
    expect(screen.getByText('Capgemini Engineering')).toBeInTheDocument();
    expect(
      screen.getByText('Microsoft Certified: Azure Fundamentals (AZ-900)')
    ).toBeInTheDocument();
    expect(screen.getByText('No todo es YAML y terminales')).toBeInTheDocument();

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

    expect(screen.getByText('Dónde he trabajado')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Cambiar idioma a inglés/i }));

    expect(screen.getByText('Where I’ve worked')).toBeInTheDocument();
    expect(screen.getByText('Not everything is YAML and terminals')).toBeInTheDocument();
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

  it('switches interactive tabs in the hero card including off-duty', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Entorno Multi-clúster & Geo-redundancia')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'python-ops' }));
    expect(screen.getByText('Tooling Interno & Ejecución Autónoma')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'off-duty' }));
    expect(screen.getByText('Cuando cierro el portátil')).toBeInTheDocument();
  });

  it('supports the interactive Minecraft block mining easter egg', async () => {
    const user = userEvent.setup();
    render(<App />);

    const mineButton = screen.getByRole('button', { name: /Pica el bloque/i });
    await user.click(mineButton);
    await user.click(mineButton);
    await user.click(mineButton);

    expect(screen.getByText(/Diamante encontrado/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Poner otro bloque/i }));
    expect(screen.queryByText(/Diamante encontrado/i)).not.toBeInTheDocument();
  });
});
