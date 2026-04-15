import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, User, Loader2, UserPlus } from 'lucide-react';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setIsLoading(true);
    try {
      await register(email, password, fullName);
      setSuccess('¡Cuenta creada exitosamente! Redirigiendo al inicio de sesión…');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.message || 'Error al registrar. Intente de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '40px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--color-primary), #8b5cf6)',
            display: 'inline-flex', justifyContent: 'center', alignItems: 'center', marginBottom: '16px',
            boxShadow: '0 4px 16px rgba(99,102,241,0.4)'
          }}>
            <UserPlus color="white" size={24} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>Crear cuenta</h1>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '0.9rem' }}>Regístrate para comenzar a usar Bookit</p>
        </div>

        {/* Error banner */}
        {error && (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--color-danger)',
            color: 'var(--color-danger)', padding: '12px', borderRadius: '8px',
            marginBottom: '20px', fontSize: '0.875rem'
          }}>
            {error}
          </div>
        )}

        {/* Success banner */}
        {success && (
          <div style={{
            backgroundColor: 'rgba(34, 197, 94, 0.1)', border: '1px solid #22c55e',
            color: '#22c55e', padding: '12px', borderRadius: '8px',
            marginBottom: '20px', fontSize: '0.875rem'
          }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="input-group">
            <label className="input-label" htmlFor="register-fullname">Nombre completo</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-dim)' }}>
                <User size={18} />
              </div>
              <input
                id="register-fullname"
                type="text"
                className="input-field"
                style={{ width: '100%', paddingLeft: '40px' }}
                placeholder="Tu nombre completo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="input-group">
            <label className="input-label" htmlFor="register-email">Correo Electrónico</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-dim)' }}>
                <Mail size={18} />
              </div>
              <input
                id="register-email"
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

          {/* Password */}
          <div className="input-group">
            <label className="input-label" htmlFor="register-password">Contraseña</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-dim)' }}>
                <Lock size={18} />
              </div>
              <input
                id="register-password"
                type="password"
                className="input-field"
                style={{ width: '100%', paddingLeft: '40px' }}
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="input-group">
            <label className="input-label" htmlFor="register-confirm">Confirmar contraseña</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-dim)' }}>
                <Lock size={18} />
              </div>
              <input
                id="register-confirm"
                type="password"
                className="input-field"
                style={{ width: '100%', paddingLeft: '40px' }}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="button"
            style={{ width: '100%', marginTop: '8px' }}
            disabled={isLoading || !email || !password || !fullName || !confirmPassword}
          >
            {isLoading ? (
              <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <><UserPlus size={18} /> Crear cuenta</>
            )}
          </button>
        </form>

        {/* Link to login */}
        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.875rem', color: 'var(--color-text-dim)' }}>
          ¿Ya tienes una cuenta?{' '}
          <Link
            to="/login"
            style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}
          >
            Inicia sesión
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
