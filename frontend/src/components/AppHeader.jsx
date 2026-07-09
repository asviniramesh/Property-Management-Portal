import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Top navigation. Implements:
 * FR-04 (logout)
 * FR-32 (role switch between Manager Portal / Client Portal)
 */
export default function AppHeader() {
  const { user, activeRole, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const roleMenuRef = useRef(null);

  const hasBothRoles = user?.roles?.includes('PROPERTY_MANAGER') && user?.roles?.includes('CLIENT');

  useEffect(() => {
    function onClickOutside(e) {
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target)) {
        setRoleMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  function handleRoleSwitch(role) {
    switchRole(role);
    setRoleMenuOpen(false);
    navigate(role === 'PROPERTY_MANAGER' ? '/manager/dashboard' : '/client/dashboard');
  }

  return (
    <header className="bg-nhs-white border-b border-nhs-grey-3 sticky top-0 z-50">
      <div className="max-w-max-width mx-auto h-header-height px-space-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-space-3 no-underline text-nhs-text min-[900px]:hidden">
          <div className="bg-nhs-blue text-nhs-white p-1.5 rounded-sm flex items-center justify-center w-8 h-8" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18M5 21V7l7-4 7 4v14" />
              <path d="M9 21v-6h6v6M9 11h2M13 11h2M9 15h2M13 15h2" />
            </svg>
          </div>
          <span className="font-heading text-body hidden sm:inline">Property Management Portal</span>
        </Link>

        {user && (
          <>
            <button
              className="flex bg-transparent border-none cursor-pointer p-space-2 min-[900px]:hidden"
              aria-expanded={menuOpen}
              aria-controls="app-header-nav"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-nhs-text">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>

            <nav
              id="app-header-nav"
              className={`${
                menuOpen
                  ? 'flex absolute top-header-height left-0 right-0 bg-nhs-white border-b border-nhs-grey-3 flex-col items-stretch p-space-4 px-space-5 gap-space-4'
                  : 'hidden'
              } min-[900px]:flex min-[900px]:static min-[900px]:flex-row min-[900px]:border-none min-[900px]:p-0 min-[900px]:ml-auto min-[900px]:items-center min-[900px]:gap-space-5`}
            >
              {hasBothRoles && (
                <div className="relative" ref={roleMenuRef}>
                  <button
                    className="flex items-center gap-space-2 bg-nhs-grey-4 border-2 border-transparent text-nhs-blue font-heading text-small px-3.5 py-2 rounded-sm cursor-pointer hover:bg-nhs-grey-3"
                    onClick={() => setRoleMenuOpen((v) => !v)}
                    aria-expanded={roleMenuOpen}
                    aria-haspopup="true"
                  >
                    {activeRole === 'PROPERTY_MANAGER' ? 'Manager Portal' : 'Client Portal'}
                    <span className="text-[10px]" aria-hidden="true">▾</span>
                  </button>
                  {roleMenuOpen && (
                    <ul className="list-none m-0 mt-space-2 py-space-2 absolute top-full left-0 bg-nhs-white border border-nhs-grey-3 rounded-sm shadow-raised min-w-[180px] z-10" role="menu">
                      <li role="menuitem">
                        <button
                          onClick={() => handleRoleSwitch('CLIENT')}
                          className={`block w-full text-left bg-transparent border-none px-space-4 py-space-3 text-small cursor-pointer text-nhs-text hover:bg-nhs-grey-4 ${activeRole === 'CLIENT' ? 'text-nhs-blue font-heading' : ''}`}
                        >
                          Client Portal
                        </button>
                      </li>
                      <li role="menuitem">
                        <button
                          onClick={() => handleRoleSwitch('PROPERTY_MANAGER')}
                          className={`block w-full text-left bg-transparent border-none px-space-4 py-space-3 text-small cursor-pointer text-nhs-text hover:bg-nhs-grey-4 ${activeRole === 'PROPERTY_MANAGER' ? 'text-nhs-blue font-heading' : ''}`}
                        >
                          Manager Portal
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              )}

              <span className="text-small text-nhs-grey-1">Hi, {user.name}</span>
              <button
                className="bg-transparent border-2 border-nhs-grey-3 text-nhs-text rounded-sm px-4 py-2 font-heading text-small cursor-pointer hover:border-status-cancelled hover:text-status-cancelled transition-colors"
                onClick={handleLogout}
              >
                Log out
              </button>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
