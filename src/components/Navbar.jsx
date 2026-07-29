import { NavLink } from 'react-router-dom';

const items = [
  {
    to: '/',
    etiqueta: 'Inicio',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-8 9 8" />
        <path d="M5 10v10h14V10" />
      </svg>
    )
  },
  {
    to: '/horario',
    etiqueta: 'Horario',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18" />
      </svg>
    )
  },
  {
    to: '/actividades',
    etiqueta: 'Actividades',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3l-6 3v15l6-3 6 3 6-3V0l-6 3-6-3z" />
        <path d="M9 3v15M15 6v15" />
      </svg>
    )
  },
  {
    to: '/grupos',
    etiqueta: 'Grupos',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="3" />
        <path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14.2c2.6.5 4.5 2.5 5 5.8" />
      </svg>
    )
  },
  {
    to: '/servicios',
    etiqueta: 'Servicios',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M7 9h10M7 13h10M7 17h6" />
      </svg>
    )
  },
  {
    to: '/oracion',
    etiqueta: 'Oracion',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-4.4-9.5-8.8C1 9 2.3 5.6 5.6 5c2-.4 3.7.6 4.4 2 .7-1.4 2.4-2.4 4.4-2 3.3.6 4.6 4 3.1 7.2C15 16.6 12 21 12 21z" />
      </svg>
    )
  },
  {
    to: '/reuniones',
    etiqueta: 'Reuniones',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 10h.01M12 10h.01M16 10h.01" />
        <path d="M21 12c0 4.4-4 8-9 8-1.3 0-2.5-.2-3.6-.7L3 21l1.4-4.2C3.5 15.5 3 13.8 3 12c0-4.4 4-8 9-8s9 3.6 9 8z" />
      </svg>
    )
  },
  {
    to: '/rutas',
    etiqueta: 'Rutas',
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20l6-16 5 10 3-6 4 12" />
        <circle cx="9" cy="4" r="1.4" />
      </svg>
    )
  }
];

export default function Navbar() {
  return (
    <nav className="nav-inferior">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) => 'nav-item' + (isActive ? ' activo' : '')}
        >
          {item.icono}
          <span>{item.etiqueta}</span>
        </NavLink>
      ))}
    </nav>
  );
}
