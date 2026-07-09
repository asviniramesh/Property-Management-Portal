import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppHeader from './AppHeader';

// ---- SVG Icons ----
const dashboardIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="9"></rect>
    <rect x="14" y="3" width="7" height="5"></rect>
    <rect x="14" y="12" width="7" height="9"></rect>
    <rect x="3" y="16" width="7" height="5"></rect>
  </svg>
);

const buildingsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
    <line x1="9" y1="22" x2="9" y2="16"></line>
    <line x1="15" y1="22" x2="15" y2="16"></line>
    <line x1="9" y1="16" x2="15" y2="16"></line>
    <line x1="9" y1="6" x2="15" y2="6"></line>
    <line x1="9" y1="10" x2="15" y2="10"></line>
  </svg>
);

const unitsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"></rect>
    <line x1="9" y1="3" x2="9" y2="21"></line>
    <line x1="3" y1="9" x2="21" y2="9"></line>
    <line x1="3" y1="15" x2="21" y2="15"></line>
  </svg>
);

const amenitiesIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
  </svg>
);

const bookingsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const maintenanceIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const usersIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const reportsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"></line>
    <line x1="12" y1="20" x2="12" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="14"></line>
  </svg>
);

const notificationsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

const searchIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const historyIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const profileIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

export default function PageShell({ children }) {
  const { activeRole } = useAuth();
  const location = useLocation();

  const managerLinks = [
    { label: 'Dashboard', path: '/manager/dashboard', icon: dashboardIcon },
    { label: 'Buildings', path: '#', icon: buildingsIcon },
    { label: 'Units', path: '#', icon: unitsIcon },
    { label: 'Amenities', path: '#', icon: amenitiesIcon },
    { label: 'Bookings', path: '#', icon: bookingsIcon },
    { label: 'Maintenance', path: '#', icon: maintenanceIcon },
    { label: 'Users', path: '#', icon: usersIcon },
    { label: 'Reports', path: '#', icon: reportsIcon },
    { label: 'Notifications', path: '#', icon: notificationsIcon },
    { label: 'Profile', path: '/profile', icon: profileIcon },
  ];

  const clientLinks = [
    { label: 'Dashboard', path: '/client/dashboard', icon: dashboardIcon },
    { label: 'Search Units', path: '#', icon: searchIcon },
    { label: 'My Bookings', path: '#', icon: bookingsIcon },
    { label: 'Booking History', path: '#', icon: historyIcon },
    { label: 'Notifications', path: '#', icon: notificationsIcon },
    { label: 'Profile', path: '/profile', icon: profileIcon },
  ];

  const currentLinks = activeRole === 'PROPERTY_MANAGER' ? managerLinks : clientLinks;

  const renderLink = (item) => {
    const isActive = location.pathname === item.path;
    const baseNavClass = "flex items-center gap-space-3 text-nhs-grey-4 no-underline p-space-3 rounded-sm text-small font-heading transition-colors duration-150 ease-in-out bg-transparent border-none w-full text-left cursor-pointer hover:bg-[rgba(255,255,255,0.1)] hover:text-nhs-white";
    const className = `${baseNavClass} ${isActive ? 'bg-nhs-blue! text-nhs-white' : ''}`;

    if (item.path.startsWith('/')) {
      return (
        <Link to={item.path} className={className} key={item.label}>
          {item.icon}
          <span>{item.label}</span>
        </Link>
      );
    }

    return (
      <a
        href={item.path}
        className={className}
        onClick={(e) => e.preventDefault()}
        key={item.label}
      >
        {item.icon}
        <span>{item.label}</span>
      </a>
    );
  };

  return (
    <div className="min-h-screen bg-nhs-white flex flex-col min-[900px]:flex-row">
      <aside className="hidden min-[900px]:flex min-[900px]:flex-col min-[900px]:w-[260px] min-[900px]:bg-nhs-dark-blue min-[900px]:text-nhs-white min-[900px]:flex-shrink-0 min-[900px]:border-r min-[900px]:border-nhs-grey-3 min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-screen min-[900px]:p-space-4 min-[900px]:py-space-5">
        <div className="flex items-center gap-space-2 mb-space-6 px-space-2">
          <div className="bg-nhs-white text-nhs-dark-blue p-1.5 rounded-sm flex items-center justify-center w-8 h-8 shrink-0" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18M5 21V7l7-4 7 4v14" />
              <path d="M9 21v-6h6v6M9 11h2M13 11h2M9 15h2M13 15h2" />
            </svg>
          </div>
          <span className="font-heading text-small text-nhs-white leading-[1.2]">Property Management Portal</span>
        </div>
        <nav className="flex flex-col gap-space-1 flex-1 overflow-y-auto">
          {currentLinks.map(renderLink)}
        </nav>
      </aside>
      <div className="flex-1 flex flex-col">
        <AppHeader />
        <main className="max-w-max-width mx-auto w-full p-space-6 px-space-5 pb-space-8">{children}</main>
      </div>
    </div>
  );
}
