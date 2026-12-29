import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { PreferencesPanel } from '@/features/preferences/PreferencesPanel';
import { ProjectNav } from '@/features/projects/ProjectNav';
import { paths } from '@/shared/config/paths';
import { useMessages } from '@/shared/i18n';
import { IconButton } from '@/shared/ui/Button';
import { CloseIcon, MenuIcon } from '@/shared/ui/icons';
import { Toaster } from '@/shared/ui/Toaster';

export function AppShell() {
  const t = useMessages();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const previousPath = useRef(pathname);

  // Client-side navigation does not move focus or scroll position on its own.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    drawerRef.current?.close();
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  const closeDrawer = () => drawerRef.current?.close();

  return (
    <div className="min-h-dvh lg:pl-64">
      <a
        href="#main"
        className="sr-only z-20 rounded-md bg-accent px-3 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.app.skipToContent}
      </a>

      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col lg:flex">
        <div className="px-5 pt-5 pb-3">
          <Brand />
        </div>
        <ProjectNav />
        <PreferencesPanel />
      </aside>

      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-canvas px-4 py-2 lg:hidden">
        <Brand />
        <IconButton
          label={t.app.openNavigation}
          aria-haspopup="dialog"
          onClick={() => drawerRef.current?.showModal()}
        >
          <MenuIcon />
        </IconButton>
      </header>

      <dialog
        ref={drawerRef}
        aria-label={t.app.navigation}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r border-line bg-surface text-fg backdrop:bg-black/60 open:flex open:flex-col lg:hidden"
        onClick={(event) => {
          // Close on the backdrop, or when the link to the current page is chosen.
          if (event.target === event.currentTarget || (event.target as Element).closest('a')) {
            closeDrawer();
          }
        }}
      >
        <div className="flex items-center justify-between px-4 py-2">
          <Brand />
          <IconButton label={t.app.closeNavigation} onClick={closeDrawer}>
            <CloseIcon />
          </IconButton>
        </div>
        <ProjectNav />
        <PreferencesPanel />
      </dialog>

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="min-h-[calc(100dvh-3.5rem)] lg:my-2 lg:mr-2 lg:min-h-[calc(100dvh-1rem)] lg:rounded-2xl lg:border lg:border-line lg:bg-surface"
      >
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
          <Outlet />
        </div>
      </main>
      <Toaster />
    </div>
  );
}

function Brand() {
  const t = useMessages();
  return (
    <Link to={paths.home} className="inline-flex items-center gap-2 rounded-md font-semibold">
      <Logo />
      {t.app.name}
    </Link>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
      <rect width="32" height="32" rx="9" className="fill-accent" />
      <path
        d="m9 16.5 4.5 4.5L23 11.5"
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-accent-fg"
      />
    </svg>
  );
}
