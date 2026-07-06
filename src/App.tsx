import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '@/components/layout/MainLayout'

// Canonical Frozen Architecture Pages
const Home = lazy(() => import('@/pages/Home'))
const Products = lazy(() => import('@/pages/Products'))
const Solutions = lazy(() => import('@/pages/Solutions'))
const Technology = lazy(() => import('@/pages/Technology'))
const Company = lazy(() => import('@/pages/Company'))
const Resources = lazy(() => import('@/pages/Resources'))
const Pricing = lazy(() => import('@/pages/Pricing'))
const BookDemo = lazy(() => import('@/pages/BookDemo'))

// Legal & Error Pages
const Privacy = lazy(() => import('@/pages/Privacy'))
const Terms = lazy(() => import('@/pages/Terms'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          {/* FROZEN CANONICAL ROUTING ARCHITECTURE */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/company" element={<Company />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/book-demo" element={<BookDemo />} />

          {/* BACKWARD COMPATIBLE LEGACY REDIRECTS */}
          <Route path="/services" element={<Navigate to="/solutions" replace />} />
          <Route path="/about" element={<Navigate to="/company" replace />} />
          <Route path="/achievements" element={<Navigate to="/resources" replace />} />
          <Route path="/contact" element={<Navigate to="/book-demo" replace />} />

          {/* LEGAL & ERROR PAGES */}
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
