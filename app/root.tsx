import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import Footer from "./components/layout/Footer";
import { ReservationProvider } from "./context/ReservationContext";
import SmoothScroll from "./components/layout/SmoothScroll";
import CustomCursor from "./components/ui/CustomCursor";
import Header from "./components/layout/Header";
import ReservationModal from "./components/ui/ReservationModal";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
  {
    rel: "preload",
    as: "image",
    href: "/images/hero5.png",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Fresh Afrique",
              "description": "Cuisine ivoirienne authentique et généreuse à Abidjan. Braisés au charbon, plats traditionnels et Babi Lifestyle.",
              "url": "https://freshafrique.ci",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Rue des Jardins",
                "addressLocality": "Cocody Deux Plateaux",
                "addressRegion": "Abidjan",
                "addressCountry": "CI"
              },
              "servesCuisine": ["Ivoirienne", "Africaine", "Braisés"],
              "priceRange": "$$",
              "openingHours": "Mo-Su 11:00-23:00",
              "currenciesAccepted": "XOF"
            })
          }}
        />
      </head>
      <body>
        <ReservationProvider>
          <SmoothScroll>
            <div className="min-h-screen relative bg-fresh-cream text-fresh-forest font-body cursor-none flex flex-col selection:bg-fresh-olive selection:text-white">
              <CustomCursor />
              <Header />
              <ReservationModal />
              <main className="grow">
                {children}
              </main>
              <Footer />
            </div>
          </SmoothScroll>
        </ReservationProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
