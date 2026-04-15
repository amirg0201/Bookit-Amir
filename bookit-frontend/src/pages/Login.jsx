import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Lock, Mail, Loader2, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      // Navigation is handled automatically by PublicRoute wrapper in App.jsx
    } catch (err) {
      setError(err.message || 'Error de autenticación. Intente de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            width: '48px', height: '48px', borderRadius: '12px', 
            backgroundColor: 'var(--color-primary)', display: 'inline-flex', 
            justifyContent: 'center', alignItems: 'center', marginBottom: '16px' 
          }}>
            <Lock color="white" size={24} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>Bienvenido de nuevo</h1>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '0.9rem' }}>Ingresa a tu cuenta para continuar</p>
        </div>

        {error && (
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--color-danger)', color: 'var(--color-danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label" htmlFor="email">Correo Electrónico</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-dim)' }}>
                <Mail size={18} />
              </div>
              <input
                id="email"
                type="email"
                className="input-field"
                style={{ width: '100%', paddingLeft: '40px' }}
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="password">Contraseña</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-dim)' }}>
                <Lock size={18} />
              </div>
              <input
                id="password"
                type="password"
                className="input-field"
                style={{ width: '100%', paddingLeft: '40px' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="button" 
            style={{ width: '100%', marginTop: '12px' }}
            disabled={isLoading || !email || !password}
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={18} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <>Ingresar <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.875rem', color: 'var(--color-text-dim)' }}>
          ¿No tienes una cuenta?{' '}
          <Link
            to="/register"
            style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}
          >
            Regístrate
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
