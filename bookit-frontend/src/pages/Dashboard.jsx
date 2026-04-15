import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../services/api';
import { LogOut, Calendar, User } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const data = await apiFetch('/appointments');
        setAppointments(data || []);
      } catch (error) {
        console.error("Error cargando citas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      <header className="glass-panel" style={{ padding: '20px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--color-primary)', padding: '8px', borderRadius: '50%' }}>
            <User color="white" size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '600' }}>Hola, {user?.fullName || 'Usuario'}</h2>
            <p style={{ color: 'var(--color-text-dim)', fontSize: '0.875rem' }}>{user?.email}</p>
          </div>
        </div>
        
        <button className="button" onClick={logout} style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <LogOut size={16} /> Cerrar Sesión
        </button>
      </header>

      <main className="glass-panel animate-fade-in" style={{ padding: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <Calendar color="var(--color-primary)" size={24} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: '500' }}>Tus Citas</h3>
        </div>

        {loading ? (
          <p style={{ color: 'var(--color-text-dim)' }}>Cargando información segura...</p>
        ) : appointments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', border: '1px dashed var(--color-border)', borderRadius: '12px' }}>
            <p style={{ color: 'var(--color-text-dim)' }}>No tienes citas registradas actualmente.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {appointments.map((appt, i) => (
              <div key={i} style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                {/* Asumimos estructura genérica para mostrar las citas */}
                <p>{appt?.title || 'Cita Programada'}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
