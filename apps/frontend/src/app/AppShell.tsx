import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { ProjectNav } from '../features/projects/ProjectNav';
import { iconButtonClass } from '../shared/ui/button-styles';
import { CloseIcon, LogoIcon, MenuIcon } from '../shared/ui/icons';
import { Toaster } from '../shared/ui/Toaster';

export function AppShell() {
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
        className="sr-only z-20 rounded-md bg-accent px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-line bg-surface lg:flex">
        <div className="px-4 py-4">
          <Brand />
        </div>
        <ProjectNav />
      </aside>

      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface px-4 py-2 lg:hidden">
        <Brand />
        <button
          type="button"
          className={iconButtonClass}
          aria-label="Open project navigation"
          aria-haspopup="dialog"
          onClick={() => drawerRef.current?.showModal()}
        >
          <MenuIcon />
        </button>
      </header>

      <dialog
        ref={drawerRef}
        aria-label="Project navigation"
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
          <button
            type="button"
            className={iconButtonClass}
            aria-label="Close project navigation"
            onClick={closeDrawer}
          >
            <CloseIcon />
          </button>
        </div>
        <ProjectNav />
      </dialog>

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10"
      >
        <Outlet />
      </main>
      <Toaster />
    </div>
  );
}

function Brand() {
  return (
    <Link to="/" className="inline-flex items-center gap-2 rounded-md font-semibold">
      <LogoIcon className="text-focus" />
      Task Manager
    </Link>
  );
}
