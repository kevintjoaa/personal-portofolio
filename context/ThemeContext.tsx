'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => { },
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Initialize theme on mount and route changes
  useEffect(() => {
    // If the explicit /home-dark route is opened, force dark mode
    if (pathname === '/home-dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
      return;
    }

    // Check stored theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      // Default to light
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, [pathname]);

  const toggleTheme = () => {
    // If currently on /home-dark and switching to light, navigate to /
    if (pathname === '/home-dark') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      router.push('/');
      return;
    }

    // If on / and user toggles to dark, we can navigate to /home-dark or simply toggle in place
    // But on any other page like /service, /projects, /contact, etc., toggle in place!
    setIsDark((prev) => {
      const nextTheme = !prev;
      if (nextTheme) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return nextTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

