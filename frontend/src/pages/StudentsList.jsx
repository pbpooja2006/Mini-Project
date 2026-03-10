import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Filter, ChevronRight, User } from 'lucide-react';
import './StudentsList.css';

const departments = [
  'Computer Science', 'Information Technology', 'Electronics & Comm.', 
  'Electrical', 'Mechanical', 'Civil', 'Chemical', 'Biotechnology', 
  'Aerospace', 'Data Science'
];

const mockStudents = [
  { id: 1, name: 'Alice Johnson', dept: 'Computer Science', year: '3rd Year', classification: 'Committed', sgpa: 9.1 },
  { id: 2, name: 'Bob Smith', dept: 'Computer Science', year: '3rd Year', classification: 'Neutral', sgpa: 7.5 },
  { id: 3, name: 'Charlie Davis', dept: 'Information Technology', year: '2nd Year', classification: 'Inactive', sgpa: 5.4 },
  { id: 4, name: 'Diana Prince', dept: 'Mechanical', year: '4th Year', classification: 'Committed', sgpa: 8.8 },
  { id: 5, name: 'Evan Wright', dept: 'Computer Science', year: '3rd Year', classification: 'Inactive', sgpa: 6.0 },
];

const StudentsList = () => {
  const [searchParams] = useSearchParams();
  const initialClass = searchParams.get('classification') || 'all';
  
  const navigate = useNavigate();
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter logic
  const filteredStudents = mockStudents.filter(s => {
    if (selectedDept !== 'All' && s.dept !== selectedDept) return false;
    if (selectedYear !== 'All' && s.year !== selectedYear) return false;
    if (initialClass !== 'all' && s.classification.toLowerCase() !== initialClass) return false;
    if (searchQuery && !s.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getBadgeClass = (classification) => {
    switch(classification.toLowerCase()) {
      case 'committed': return 'badge-success';
      case 'neutral': return 'badge-warning';
      case 'inactive': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  return (
    <div className="students-list animate-fade-in">
      <div className="page-header mb-6">
        <div>
          <h1 className="text-2xl font-bold">Students Directory</h1>
          <p className="text-muted mt-1">Browse and filter students by department and year</p>
        </div>
        <div className="search-bar">
          <Search size={18} className="text-muted" />
          <input 
            type="text" 
            placeholder="Search by name or ID..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="filters-section card mb-6">
        <div className="filter-group">
          <label className="text-muted mb-2 block">Department (10)</label>
          <div className="pill-container">
            <button 
              className={`pill ${selectedDept === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedDept('All')}
            >
              All Departments
            </button>
            {departments.map(dept => (
              <button 
                key={dept} 
                className={`pill ${selectedDept === dept ? 'active' : ''}`}
                onClick={() => setSelectedDept(dept)}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group mt-6">
          <label className="text-muted mb-2 block">Year of Study</label>
          <div className="pill-container">
            {['All', '1st Year', '2nd Year', '3rd Year', '4th Year'].map(year => (
              <button 
                key={year} 
                className={`pill ${selectedYear === year ? 'active' : ''}`}
                onClick={() => setSelectedYear(year)}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="students-table-container card p-0">
        <table className="data-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>Status</th>
              <th>SGPA</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map(student => (
                <tr key={student.id} className="hover-row" onClick={() => navigate(`/students/${student.id}`)}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar-sm"><User size={16} /></div>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </td>
                  <td className="text-muted">{student.dept}</td>
                  <td className="text-muted">{student.year}</td>
                  <td>
                    <span className={`badge ${getBadgeClass(student.classification)}`}>
                      {student.classification}
                    </span>
                  </td>
                  <td className="font-medium">{student.sgpa}</td>
                  <td>
                    <button className="icon-btn-sm" title="View Profile">
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-8 text-muted">
                  No students found matching the selected criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentsList;
