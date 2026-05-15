import Layout from "@/components/Layout";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/Home"));
const RegisterPage = lazy(() => import("@/pages/Register"));
const RaceInfoPage = lazy(() => import("@/pages/RaceInfo"));
const CoursePage = lazy(() => import("@/pages/Course"));
const AboutMaladPage = lazy(() => import("@/pages/AboutMalad"));
const GalleryPage = lazy(() => import("@/pages/Gallery"));
const VolunteerPage = lazy(() => import("@/pages/Volunteer"));
const SponsorsPage = lazy(() => import("@/pages/Sponsors"));
const ResultsPage = lazy(() => import("@/pages/Results"));
const BlogPage = lazy(() => import("@/pages/Blog"));
const BlogPostPage = lazy(() => import("@/pages/BlogPost"));
const AdminPage = lazy(() => import("@/pages/Admin"));
const NotFoundPage = lazy(() => import("@/pages/NotFound"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-muted border-t-accent rounded-full animate-spin" />
      <p className="text-muted-foreground text-sm tracking-widest uppercase">
        Loading...
      </p>
    </div>
  </div>
);

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <RegisterPage />
    </Suspense>
  ),
});

const raceInfoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/race-info",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <RaceInfoPage />
    </Suspense>
  ),
});

const courseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/course",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CoursePage />
    </Suspense>
  ),
});

const aboutMaladRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about-malad",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AboutMaladPage />
    </Suspense>
  ),
});

const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <GalleryPage />
    </Suspense>
  ),
});

const volunteerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/volunteer",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <VolunteerPage />
    </Suspense>
  ),
});

const sponsorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sponsors",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SponsorsPage />
    </Suspense>
  ),
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ResultsPage />
    </Suspense>
  ),
});

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BlogPage />
    </Suspense>
  ),
});

const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BlogPostPage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPage />
    </Suspense>
  ),
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotFoundPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  registerRoute,
  raceInfoRoute,
  courseRoute,
  aboutMaladRoute,
  galleryRoute,
  volunteerRoute,
  sponsorsRoute,
  resultsRoute,
  blogRoute,
  blogPostRoute,
  adminRoute,
  notFoundRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
