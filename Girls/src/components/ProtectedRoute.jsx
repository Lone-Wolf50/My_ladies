import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';

/**
 * ProtectedRoute
 * Wrap any private <Route> element with this component.
 *
 * Usage:
 *   <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
 *
 * Behaviour:
 *  - While auth state is loading → show spinner (prevents flash-of-login)
 *  - If user is not authenticated → redirect to /login, preserving intended URL
 *  - If role restriction is set and user lacks that role → redirect to /
 */
export default function ProtectedRoute({ children, requiredRole = null }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  /* ── 1. Auth state still initialising ─────────────────────────────────── */
  if (loading) {
    return (
      <div className="page-loader" aria-label="Loading…">
        <div className="spinner" role="status" aria-hidden="true" />
        <p style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>
          Verifying session…
        </p>
      </div>
    );
  }

  /* ── 2. Not authenticated ──────────────────────────────────────────────── */
  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  /* ── 3. Role-based access control ─────────────────────────────────────── */
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  /* ── 4. Authorised — render children ──────────────────────────────────── */
  return children;
}