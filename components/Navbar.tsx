"use client";

import { Disclosure, Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDown, Menu as Bars3Icon, X as XMarkIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const navigation = [
  { name: "Work", href: "/work" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/aboutme" },
];

const moreNavigation = [
  { name: "Writing", href: "/writing" },
  { name: "Playground", href: "/playground" },
  { name: "Links", href: "/links" },
];

const socialLinks = [
  { name: "Resume", href: "https://docs.google.com/document/d/1f5oV6IebgAPDjHWuhbLtVdXS0Z0eDX5Wmr3N8WIbHQU/edit?usp=sharing", current: false },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const moreActive = moreNavigation.some((item) => isActivePath(pathname, item.href));

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav aria-label="Main" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4 pointer-events-none">
      <div className="flex items-center justify-between w-full h-14 px-3 bg-[var(--card)] backdrop-blur-xl border border-[var(--border)] rounded-2xl pointer-events-auto shadow-2xl transition-colors duration-300">
        {/* Logo Container */}
        <div className="flex items-center text-[var(--foreground)]">
          <Link href="/" className="flex items-center font-bold text-lg tracking-tighter uppercase">
            <span>A</span>
            <span
              className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isScrolled ? 'max-w-0 opacity-0' : 'max-w-[80px] opacity-100'
                }`}
            >
              ditya
            </span>
            <span className={`transition-all duration-700 ${isScrolled ? 'ml-1' : 'ml-2'}`}>
              O
            </span>
            <span
              className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isScrolled ? 'max-w-0 opacity-0' : 'max-w-[80px] opacity-100'
                }`}
            >
              swal
            </span>
            {/* Dynamic Island Camera Light */}
            <div className="ml-2 w-1 h-1 rounded-full bg-emerald-500 animate-pulse-camera shadow-[0_0_8px_rgba(16,185,129,0.5)] flex-shrink-0" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navigation.map((item) => {
            const isActive = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-all duration-300 ${isActive ? "text-[var(--foreground)]" : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
              >
                {item.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-active"
                    className="h-px bg-[var(--foreground)] mt-0.5"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          <Menu as="div" className="relative">
            <MenuButton
              className={`group text-sm font-medium transition-colors duration-300 rounded focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--foreground)] ${moreActive ? "text-[var(--foreground)]" : "text-[var(--muted)] hover:text-[var(--foreground)] data-[open]:text-[var(--foreground)]"
                }`}
            >
              <span className="flex items-center gap-1">
                More
                <ChevronDown
                  className="w-3.5 h-3.5 transition-transform duration-200 group-data-[open]:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </span>
              {moreActive && (
                <motion.div
                  layoutId="navbar-active"
                  className="h-px bg-[var(--foreground)] mt-0.5"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </MenuButton>
            <MenuItems
              transition
              className="absolute right-0 top-full mt-4 w-44 origin-top-right rounded-xl border border-[var(--border)] bg-[var(--background)] p-1.5 shadow-2xl focus:outline-none transition duration-150 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 motion-reduce:transition-none"
            >
              {moreNavigation.map((item) => {
                const isActive = isActivePath(pathname, item.href);
                return (
                  <MenuItem key={item.name}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors data-[focus]:bg-[#090F05]/5 dark:data-[focus]:bg-white/5 data-[focus]:text-[var(--foreground)] ${isActive ? "text-[var(--foreground)]" : "text-[var(--muted)]"
                        }`}
                    >
                      {item.name}
                    </Link>
                  </MenuItem>
                );
              })}
            </MenuItems>
          </Menu>
        </div>

        {/* Theme Toggle Switch */}
        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="relative flex items-center gap-1 px-1 py-1 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 transition-colors duration-300 hover:border-zinc-400 dark:hover:border-zinc-600"
            aria-label="Toggle theme"
          >
            {mounted ? (
              <>
                {/* Sun Icon */}
                <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-300 ${theme === "light" ? "text-orange-500" : "text-zinc-400 dark:text-zinc-600"
                  }`}>
                  <Sun className="w-4 h-4" />
                </div>

                {/* Moon Icon */}
                <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-300 ${theme === "dark" ? "text-indigo-400" : "text-zinc-400"
                  }`}>
                  <Moon className="w-4 h-4" />
                </div>

                {/* Sliding Background */}
                <motion.div
                  className="absolute top-1 left-1 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 shadow-md"
                  initial={false}
                  animate={{
                    x: theme === "dark" ? 32 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              </>
            ) : (
              <>
                {/* Placeholder icons during SSR */}
                <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full text-zinc-400">
                  <Sun className="w-4 h-4" />
                </div>
                <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full text-zinc-400">
                  <Moon className="w-4 h-4" />
                </div>
              </>
            )}
          </button>
          <Link
            href="https://docs.google.com/document/d/1f5oV6IebgAPDjHWuhbLtVdXS0Z0eDX5Wmr3N8WIbHQU/edit?usp=sharing"
            className="hidden md:inline-flex bg-[var(--foreground)] text-[var(--background)] px-4 py-1.5 rounded-md text-[14px] font-bold uppercase tracking-wider hover:opacity-90 transition-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </Link>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Disclosure>
              {({ open }) => (
                <>
                  <Disclosure.Button className="p-1 text-[var(--muted)] hover:text-[var(--foreground)] rounded focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--foreground)]">
                    <span className="sr-only">{open ? "Close" : "Open"} main menu</span>
                    {open ? (
                      <XMarkIcon className="block h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Bars3Icon className="block h-5 w-5" aria-hidden="true" />
                    )}
                  </Disclosure.Button>

                  <AnimatePresence>
                    {open && (
                      <Disclosure.Panel
                        static
                        as={motion.div}
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="absolute top-full left-0 right-0 mt-4 p-4 bg-[var(--background)] rounded-3xl border border-[var(--border)] shadow-2xl transition-colors duration-300"
                      >
                        <div className="space-y-1">
                          {[...navigation, ...moreNavigation].map((item) => (
                            <Disclosure.Button
                              key={item.name}
                              as={Link}
                              href={item.href}
                              aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                              className={`block w-full px-4 py-3 text-sm font-bold uppercase tracking-widest rounded-xl transition-all duration-300 ${isActivePath(pathname, item.href)
                                ? "text-[var(--foreground)] bg-[#090F05]/5 dark:bg-white/5"
                                : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[#090F05]/5 dark:hover:bg-white/5"
                                }`}
                            >
                              {item.name}
                            </Disclosure.Button>
                          ))}
                          <div className="pt-2 border-t border-[var(--border)]">
                            <Disclosure.Button
                              as={Link}
                              href="https://docs.google.com/document/d/1f5oV6IebgAPDjHWuhbLtVdXS0Z0eDX5Wmr3N8WIbHQU/edit?usp=sharing"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block w-full px-4 py-3 text-sm font-bold uppercase tracking-widest rounded-xl text-center bg-[var(--foreground)] text-[var(--background)] hover:opacity-90 transition-all"
                            >
                              Resume
                            </Disclosure.Button>
                          </div>
                        </div>
                      </Disclosure.Panel>
                    )}
                  </AnimatePresence>
                </>
              )}
            </Disclosure>
          </div>
        </div>
      </div>
    </nav>
  );
}
