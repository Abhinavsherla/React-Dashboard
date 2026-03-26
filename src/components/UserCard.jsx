import { motion } from 'framer-motion';
import { Mail, Phone, Building2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const UserCard = ({ user }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 242, 255, 0.1)' }}
      className="glass-container p-4 flex flex-column gap-4"
      style={{ padding: '24px' }}
    >
      <div className="flex justify-between items-center">
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{user.name}</h3>
        <Link to={`/user/${user.id}`} className="btn-primary" style={{ padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ChevronRight size={20} />
        </Link>
      </div>

      <div className="flex flex-column gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <div className="flex items-center gap-2">
          <Mail size={16} color="var(--accent-primary)" />
          <span>{user.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={16} color="var(--accent-primary)" />
          <span>{user.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <Building2 size={16} color="var(--accent-primary)" />
          <span>{user.company.name}</span>
        </div>
      </div>

      <Link 
        to={`/user/${user.id}`} 
        style={{ 
          marginTop: 'auto', 
          textDecoration: 'none', 
          color: 'var(--accent-primary)', 
          fontSize: '0.9rem', 
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}
      >
        View Profile
        <ChevronRight size={14} />
      </Link>
    </motion.div>
  );
};

export default UserCard;
