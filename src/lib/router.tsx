import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

interface RouterContextValue {
  pathname: string;
  hash: string;
  preselectedService: string | null;
  preselectedCoverage: string | null;
  navigate: (
    to: string,
    options?: {service?: string; coverage?: string; replace?: boolean}
  ) => void;
  clearPreselection: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function parseDestination(to: string): {pathname: string; hash: string} {
  const [pathPart, hashPart] = to.split('#');
  const cleanPath = pathPart ? (pathPart.startsWith('/') ? pathPart : `/${pathPart}`) : window.location.pathname;
  return {
    pathname: cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') : cleanPath,
    hash: hashPart ? `#${hashPart}` : '',
  };
}

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [pathname, setPathname] = useState<string>(() => {
    const raw = window.location.pathname;
    return raw.length > 1 ? raw.replace(/\/+$/, '') : raw || '/';
  });
  const [hash, setHash] = useState<string>(() => window.location.hash || '');
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedCoverage, setPreselectedCoverage] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      const raw = window.location.pathname;
      setPathname(raw.length > 1 ? raw.replace(/\/+$/, '') : raw || '/');
      setHash(window.location.hash || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      });
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, [pathname, hash]);

  const navigate = useCallback(
    (to: string, options?: {service?: string; coverage?: string; replace?: boolean}) => {
      if (options?.service) setPreselectedService(options.service);
      if (options?.coverage) setPreselectedCoverage(options.coverage);

      const dest = parseDestination(to);
      const nextUrl = `${dest.pathname}${dest.hash}`;
      if (options?.replace) {
        window.history.replaceState(null, '', nextUrl);
      } else if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      setPathname(dest.pathname);
      setHash(dest.hash);

      if (dest.hash) {
        const targetId = dest.hash.slice(1);
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({behavior: 'smooth', block: 'start'});
          }
        }, 60);
      }
    },
    []
  );

  const clearPreselection = useCallback(() => {
    setPreselectedService(null);
    setPreselectedCoverage(null);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        pathname,
        hash,
        preselectedService,
        preselectedCoverage,
        navigate,
        clearPreselection,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  servicePreset?: string;
  coveragePreset?: string;
}

export function Link({to, servicePreset, coveragePreset, onClick, ...rest}: LinkProps) {
  const {navigate} = useRouter();
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(to, {service: servicePreset, coverage: coveragePreset});
  };
  return <a href={to} onClick={handleClick} {...rest} />;
}
