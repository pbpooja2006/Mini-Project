import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, TrendingUp, Minus, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const classifications = [
    {
      id: 'committed',
      title: 'Committed',
      count: 452,
      icon: <TrendingUp size={24} className="text-success" />,
      colorClass: 'card-success',
      description: 'High engagement and attendance'
    },
    {
      id: 'neutral',
      title: 'Neutral',
      count: 834,
      icon: <Minus size={24} className="text-warning" />,
      colorClass: 'card-warning',
      description: 'Average engagement levels'
    },
    {
      id: 'inactive',
      title: 'Inactive',
      count: 128,
      icon: <AlertCircle size={24} className="text-danger" />,
      colorClass: 'card-danger',
      description: 'Require immediate attention',
      isAlert: true
    },
    {
      id: 'all',
      title: 'All Students',
      count: 1414,
      icon: <Users size={24} className="text-primary" />,
      colorClass: 'card-primary',
      description: 'Total enrolled students'
    }
  ];

  const handleCardClick = (id) => {
    // Navigate to department selection for this classification
    navigate(`/students?classification=${id}`);
  };

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-header mb-6">
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-muted mt-1">Monitor student engagement across all departments</p>
      </div>

      <div className="classification-grid">
        {classifications.map((item) => (
          <div 
            key={item.id} 
            className={`stat-card ${item.colorClass} ${item.isAlert ? 'alert-pulse' : ''}`}
            onClick={() => handleCardClick(item.id)}
          >
            <div className="stat-card-header">
              <h3 className="stat-title">{item.title}</h3>
              <div className="stat-icon">{item.icon}</div>
            </div>
            <div className="stat-body">
              <div className="stat-value">{item.count}</div>
              <p className="stat-desc">{item.description}</p>
            </div>
            <div className="stat-footer">
              <span className="view-details">View Departments →</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-widgets mt-8">
        <div className="card widget-card">
          <div className="widget-header">
            <h3>Recent Alerts</h3>
            <button className="btn btn-outline btn-sm">View All</button>
          </div>
          <div className="widget-body p-0">
            <ul className="alert-list">
              <li className="alert-item">
                <div className="alert-icon bg-danger-light text-danger">
                  <AlertCircle size={16} />
                </div>
                <div className="alert-content">
                  <p className="alert-text"><strong>Computer Science</strong> has 14 students shifted to Inactive.</p>
                  <span className="alert-time">2 hours ago</span>
                </div>
              </li>
              <li className="alert-item">
                <div className="alert-icon bg-warning-light text-warning">
                  <Minus size={16} />
                </div>
                <div className="alert-content">
                  <p className="alert-text"><strong>Mechanical Eng</strong> attendance dropped by 5%.</p>
                  <span className="alert-time">5 hours ago</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
