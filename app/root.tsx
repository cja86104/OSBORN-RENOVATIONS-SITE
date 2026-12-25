import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useMatches } from "react-router";
import type { Route } from "./+types/root";
import { SiteFooter } from "./components/navigation/SiteFooter.tsx";
import { SiteHeader } from "./components/navigation/SiteHeader.tsx";
import { FOOTER_LEGAL_NAV, HEADER_NAV, PRIMARY_NAV, availableNavItems } from "./components/navigation/nav-items.ts";
import { MAIN_CONTENT_ID, showsSiteShell } from "./components/navigation/site-shell.ts";
import { COMPANY } from "./content/company.ts";
import { CLIENT_PORTAL_URL } from "./site-config.ts";
import { PRERENDERED_PATHS } from "./site-routes.ts";
import "./styles/global.css";

const NAV_OPTIONS = { clientPortalUrl: CLIENT_PORTAL_URL, phoneTel: COMPANY.phone.tel };
const HEADER_ITEMS = availableNavItems(HEADER_NAV, PRERENDERED_PATHS, NAV_OPTIONS);
const FOOTER_ITEMS = availableNavItems(PRIMARY_NAV, PRERENDERED_PATHS, NAV_OPTIONS);
const LEGAL_ITEMS = availableNavItems(FOOTER_LEGAL_NAV, PRERENDERED_PATHS, NAV_OPTIONS);

export function links(): Route.LinkDescriptors {
  return [
    { rel: "icon", href: "/favicon.png", type: "image/png" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  ];
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const matches = useMatches();
  if (!matches.every((match) => showsSiteShell(match.handle))) {
    return <Outlet />;
  }
  return (
    <>
      <a className="skip-link" href={`#${MAIN_CONTENT_ID}`}>
        Skip to content
      </a>
      <SiteHeader items={HEADER_ITEMS} phone={COMPANY.phone} />
      <main id={MAIN_CONTENT_ID} tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter items={FOOTER_ITEMS} legal={LEGAL_ITEMS} company={COMPANY} />
    </>
  );
}
