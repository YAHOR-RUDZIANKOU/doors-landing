"use client";

import { usePathname } from "next/navigation";
import { Box, Group, Link } from "@/ui-kit";
import { PAGE_TITLES, ROUTES } from "@/navigation";
import LogoIcon from "@/components/LogoIcon/LogoIcon";
import NavLink from "../NavLink/NavLink";

const navLinks = [
  { href: ROUTES.catalog, label: PAGE_TITLES.catalog },
  { href: ROUTES.contacts, label: PAGE_TITLES.contacts },
];

const HeaderNavigation = () => {
  const pathname = usePathname();
  const isHome = pathname === ROUTES.home;

  return (
    <Group gap="xl" h="100%">
      <Link
        href={ROUTES.home}
        tone={isHome ? "inverse" : "inverseMuted"}
        fz="xl"
        fw={700}
        h="100%"
        display="flex"
        aria-current={isHome ? "page" : undefined}
        style={{
          alignItems: "center",
          boxShadow: isHome
            ? "inset 0 -3px var(--mantine-color-brand-5)"
            : undefined,
        }}
      >
        <Group gap="sm">
          <Box style={{ opacity: isHome ? 1 : 0.65 }}>
            <LogoIcon />
          </Box>
          СТАЛЬНАЯ ЛИНИЯ
        </Group>
      </Link>

      <Group component="nav" gap="xl">
        {navLinks.map((link) => (
          <NavLink
            key={link.href}
            href={link.href}
            label={link.label}
            isActive={pathname === link.href || pathname.startsWith(`${link.href}/`)}
          />
        ))}
      </Group>
    </Group>
  );
};

export default HeaderNavigation;
