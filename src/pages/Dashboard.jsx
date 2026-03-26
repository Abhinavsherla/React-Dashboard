import { useState, useEffect, useMemo } from 'react';
import { fetchUsers } from '../services/api';
import UserCard from '../components/UserCard';
import { Search, SortAsc, SortDesc, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getUsers();
  }, []);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedUsers = useMemo(() => {
    return users
      .filter((user) => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => {
        const aValue = sortConfig.key === 'company' ? a.company.name : a[sortConfig.key];
        const bValue = sortConfig.key === 'company' ? b.company.name : b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
  }, [users, searchTerm, sortConfig]);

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

  return (
    <div className="container">
      <header className="flex justify-between items-center" style={{ marginBottom: '40px' }}>
        <div className="flex items-center gap-4">
          <div className="glass-container" style={{ padding: '12px', borderRadius: '16px', background: 'var(--surface-color)' }}>
            <Users size={32} color="var(--accent-primary)" />
          </div>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-1px' }}>User Directory</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Manage and explore your team network</p>
          </div>
        </div>
      </header>

      <div className="glass-container" style={{ padding: '24px', marginBottom: '32px' }}>
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
            <Search 
              size={20} 
              style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', paddingLeft: '48px' }}
            />
          </div>

          <div className="flex gap-4">
            <button 
              className="flex items-center gap-2"
              onClick={() => handleSort('name')}
              style={{ background: 'none', border: 'none', color: sortConfig.key === 'name' ? 'var(--accent-primary)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: '500' }}
            >
              Sort by Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />)}
            </button>
            <button 
              className="flex items-center gap-2"
              onClick={() => handleSort('company')}
              style={{ background: 'none', border: 'none', color: sortConfig.key === 'company' ? 'var(--accent-primary)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: '500' }}
            >
              Sort by Company {sortConfig.key === 'company' && (sortConfig.direction === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />)}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        <motion.div layout className="user-grid">
          {filteredAndSortedUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredAndSortedUsers.length === 0 && (
        <div className="text-center" style={{ padding: '80px 0', color: 'var(--text-secondary)' }}>
          No users found matching your search.
        </div>
      )}
    </div>
  );
};

export default Dashboard;
