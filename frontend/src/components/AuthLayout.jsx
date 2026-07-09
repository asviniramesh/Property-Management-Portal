import heroImg from '../assets/hero.png';

/**
 * Shared centred-card layout for Login / Forgot Password screens,
 * matching the mockup's "sign in to your account" card pattern.
 * Uses a modern split screen on desktop with the hero image on the left.
 */
export default function AuthLayout({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex bg-nhs-grey-4">
      <div className="hidden min-[900px]:block min-[900px]:w-1/2 relative overflow-hidden">
        <img src={heroImg} alt="Modern architecture buildings" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,94,184,0.1)] to-[rgba(0,48,135,0.35)] pointer-events-none" />
      </div>
      <div className="flex-1 flex items-center justify-center p-space-5 min-[900px]:w-1/2 min-[900px]:flex-none min-[900px]:bg-nhs-grey-4">
        <div className="bg-nhs-white rounded-md shadow-raised p-space-6 py-space-7 w-full max-w-[440px]">
          <div className="flex justify-center mb-space-5">
            <div className="bg-nhs-blue text-nhs-white p-2 rounded-sm flex items-center justify-center w-10 h-10" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6h6v6M9 11h2M13 11h2M9 15h2M13 15h2" />
              </svg>
            </div>
          </div>
          {eyebrow && <p className="text-center uppercase tracking-widest text-caption font-heading text-nhs-blue mb-space-2">{eyebrow}</p>}
          <h1 className="text-center mb-space-2 text-h2 font-heading">{title}</h1>
          {subtitle && <p className="text-center text-nhs-grey-1 font-light mb-space-6">{subtitle}</p>}
          <div>{children}</div>
          {footer && <div className="mt-space-5 text-center text-small text-nhs-grey-1">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
