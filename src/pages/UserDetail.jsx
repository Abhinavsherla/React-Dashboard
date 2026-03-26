import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchUserById } from '../services/api';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Phone, Globe, MapPin, Building2, User } from 'lucide-react';

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await fetchUserById(id);
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, [id]);

  if (loading) return (
    <div className="container flex items-center justify-center" style={{ height: '80vh' }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{ width: '40px', height: '40px', border: '4px solid var(--surface-border)', borderTopColor: 'var(--accent-primary)', borderRadius: '50%' }}
      />
    </div>
  );

  if (error) return <div className="container text-center">{error}</div>;
  if (!user) return <div className="container text-center">User not found.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container"
    >
      <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none', color: 'var(--text-secondary)', marginBottom: '32px', display: 'inline-flex' }}>
        <ArrowLeft size={20} />
        Back to Directory
      </Link>

      <div className="glass-container" style={{ padding: '40px', overflow: 'hidden', position: 'relative' }}>
        {/* Profile Header */}
        <div className="flex items-center gap-6 flex-wrap" style={{ marginBottom: '40px' }}>
          <div className="glass-container flex items-center justify-center" style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(0, 242, 255, 0.1), rgba(112, 0, 255, 0.1))' }}>
            <User size={48} color="var(--accent-primary)" />
          </div>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '700' }}>{user.name}</h1>
            <p style={{ color: 'var(--accent-primary)', fontSize: '1.1rem' }}>@{user.username}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          {/* Contact Information */}
          <div className="flex flex-column gap-6">
            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>Contact Details</h2>
            <div className="flex flex-column gap-4">
              <DetailItem icon={<Mail size={20} />} label="Email" value={user.email} />
              <DetailItem icon={<Phone size={20} />} label="Phone" value={user.phone} />
              <DetailItem icon={<Globe size={20} />} label="Website" value={user.website} />
            </div>
          </div>

          {/* Business & Location */}
          <div className="flex flex-column gap-6">
            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>Professional</h2>
            <div className="flex flex-column gap-4">
              <DetailItem 
                icon={<Building2 size={20} />} 
                label="Company" 
                value={user.company.name} 
                subValue={user.company.catchPhrase} 
              />
              <DetailItem 
                icon={<MapPin size={20} />} 
                label="Address" 
                value={`${user.address.suite}, ${user.address.street}`} 
                subValue={`${user.address.city}, ${user.address.zipcode}`} 
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const DetailItem = ({ icon, label, value, subValue }) => (
  <div className="flex gap-4">
    <div style={{ color: 'var(--accent-primary)', marginTop: '4px' }}>{icon}</div>
    <div>
      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>{label}</div>
      <div style={{ fontSize: '1.1rem', fontWeight: '500' }}>{value}</div>
      {subValue && <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>{subValue}</div>}
    </div>
  </div>
);

export default UserDetail;
