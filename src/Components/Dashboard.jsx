import { BarChart3, Users, DollarSign, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { label: 'Total Revenue', value: '$45,231', icon: <DollarSign />, trend: '+12.5%' },
    { label: 'Active Users', value: '2,340', icon: <Users />, trend: '+3.2%' },
    { label: 'Sales', value: '421', icon: <TrendingUp />, trend: '+18%' },
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Project Dashboard</h1>
        <p>Welcome back! Here is what`s happening today.</p>
      </header>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
              <small className="trend-positive">{stat.trend} from last month</small>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="main-chart-placeholder">
          <BarChart3 size={48} />
          <p>Analytics Visualization Placeholder</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;