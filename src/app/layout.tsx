'use client';
import { useEffect, useState } from 'react';
import './globals.css'; // if you're using Tailwind

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const name = localStorage.getItem('userName');
    setShowNav(!!name);
  }, []);

  return (
    <html lang="en">
      <body className="font-sans antialiased pb-20">
        {children}
        {showNav && (
          <nav className="fixed bottom-0 left-0 w-full p-4 text-center shadow-md">
            <div className="flex justify-between">
              <a href="/tasks" className="flex-1 text-center">Tasks</a>
              <a href="/profile" className="flex-1 text-center">Profile</a>
              <a href="/rewards" className="flex-1 text-center">Rewards</a>
            </div>
          </nav>
        )}
      </body>
    </html>
  );
}
