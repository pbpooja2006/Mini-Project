import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, User, Mail, Phone, Calendar, BookOpen, 
  MapPin, Award, Activity, Star, CheckCircle, Github, Linkedin, Code, Briefcase
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './StudentProfile.css';

// Mock detailed student data
const studentData = {
  id: 1,
  name: "Alice Johnson",
  email: "alice.j@university.edu",
  phone: "+1 (555) 123-4567",
  dept: "Computer Science",
  year: "3rd Year",
  classification: "Committed",
  mentor: "Dr. Robert Chen",
  warden: "Mrs. Sarah Jenkins",
  residence: "Hosteller",
  
  attendance: {
    percentage: 92.5,
    presentDays: 148,
    leaveCount: 12
  },
  
  academic: [
    { sem: "Sem 1", sgpa: 8.9, cgpa: 8.9 },
    { sem: "Sem 2", sgpa: 9.2, cgpa: 9.05 },
    { sem: "Sem 3", sgpa: 8.8, cgpa: 8.96 },
    { sem: "Sem 4", sgpa: 9.4, cgpa: 9.07 },
    { sem: "Sem 5", sgpa: 9.1, cgpa: 9.08 },
  ],
  
  codingProfiles: [
    { platform: "GitHub", handle: "alice-j", url: "#", icon: <Github size={18} /> },
    { platform: "LinkedIn", handle: "alice.johnson", url: "#", icon: <Linkedin size={18} /> },
    { platform: "LeetCode", handle: "alice_codes", url: "#", icon: <Code size={18} /> },
    { platform: "HackerRank", handle: "alice_j", url: "#", icon: <Code size={18} /> }
  ],
  
  skills: {
    acquired: ["React.js", "Java Spring Boot", "MySQL", "Docker", "AWS"],
    toLearn: ["GraphQL", "Kubernetes", "Microservices"]
  },
  
  trainings: ["Full Stack Web Dev Bootcamp", "Cloud Computing Workshop 2025"],
  
  metrics: {
    rewardPoints: 2450,
    activityPoints: 320,
    engagementLevel: 95
  }
};

const StudentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="student-profile animate-fade-in">
      <button className="back-btn mb-4" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        <span>Back to Students</span>
      </button>

      <div className="profile-grid">
        {/* Left Column - Core Info */}
        <div className="profile-col-left">
          {/* Main Info Card */}
          <div className="card profile-main-card">
            <div className="profile-header text-center pb-6 border-b">
              <div className="profile-avatar mx-auto mb-4">
                <User size={48} className="text-primary" />
              </div>
              <h2 className="text-xl font-bold">{studentData.name}</h2>
              <p className="text-muted">{studentData.dept} • {studentData.year}</p>
              <div className="mt-3">
                <span className="badge badge-success">{studentData.classification}</span>
              </div>
            </div>
            
            <div className="profile-details pt-4">
              <div className="detail-row">
                <Mail size={16} className="text-muted" />
                <span>{studentData.email}</span>
              </div>
              <div className="detail-row">
                <Phone size={16} className="text-muted" />
                <span>{studentData.phone}</span>
              </div>
              <div className="detail-row">
                <MapPin size={16} className="text-muted" />
                <span>{studentData.residence}</span>
              </div>
              <div className="detail-row">
                <User size={16} className="text-muted" />
                <span>Mentor: {studentData.mentor}</span>
              </div>
              {studentData.residence === 'Hosteller' && (
                <div className="detail-row">
                  <BookOpen size={16} className="text-muted" />
                  <span>Warden: {studentData.warden}</span>
                </div>
              )}
            </div>
          </div>

          {/* Engagement Metrics */}
          <div className="card mt-4">
            <h3 className="card-title mb-4 flex items-center gap-2">
              <Activity size={18} className="text-primary" />
              Engagement Metrics
            </h3>
            <div className="metrics-grid">
              <div className="metric-box bg-primary-light text-primary">
                <Star size={20} />
                <div className="metric-content">
                  <span className="metric-val">{studentData.metrics.rewardPoints}</span>
                  <span className="metric-label">Reward Pts</span>
                </div>
              </div>
              <div className="metric-box bg-success-light text-success">
                <Award size={20} />
                <div className="metric-content">
                  <span className="metric-val">{studentData.metrics.activityPoints}</span>
                  <span className="metric-label">Activity Pts</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-muted">Overall Engagement</span>
                <span className="font-bold text-primary">{studentData.metrics.engagementLevel}%</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar bg-primary" style={{ width: `${studentData.metrics.engagementLevel}%` }}></div>
              </div>
            </div>
          </div>

          {/* Social / Coding Links */}
          <div className="card mt-4">
            <h3 className="card-title mb-4">Coding Platforms</h3>
            <div className="links-list">
              {studentData.codingProfiles.map((profile, i) => (
                <a key={i} href={profile.url} className="platform-link">
                  <div className="flex items-center gap-3">
                    {profile.icon}
                    <span>{profile.platform}</span>
                  </div>
                  <span className="text-muted text-sm">{profile.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Stats & Graphs */}
        <div className="profile-col-right flex-col gap-4">
          
          {/* Attendance Stats */}
          <div className="card attendance-card flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">Attendance</h3>
              <p className="text-muted text-sm">Current Semester</p>
            </div>
            <div className="flex gap-6">
              <div className="stat-circle">
                <div className="circle-inner">
                  <span className="text-xl font-bold text-success">{studentData.attendance.percentage}%</span>
                </div>
              </div>
              <div className="flex-col justify-center gap-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle size={16} className="text-success" />
                  <span><strong className="text-success">{studentData.attendance.presentDays}</strong> Present Days</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-danger" />
                  <span><strong className="text-danger">{studentData.attendance.leaveCount}</strong> Leaves/Absent</span>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Performance Chart */}
          <div className="card chart-card flex-1">
            <h3 className="card-title mb-6">Academic Performance</h3>
            <div className="chart-container" style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={studentData.academic} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="sem" axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 10]} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  />
                  <Line type="monotone" dataKey="sgpa" name="SGPA" stroke="#4338ca" strokeWidth={3} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="cgpa" name="CGPA" stroke="#10b981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Skills & Trainings */}
          <div className="card">
            <h3 className="card-title mb-4 flex items-center gap-2">
              <Briefcase size={18} className="text-primary" />
              Skills & Training
            </h3>
            
            <div className="skills-grid">
              <div>
                <h4 className="text-sm font-semibold text-muted mb-2 uppercase tracking-wider">Acquired Skills</h4>
                <div className="pill-container">
                  {studentData.skills.acquired.map(skill => (
                    <span key={skill} className="skill-pill acquired">{skill}</span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-muted mb-2 uppercase tracking-wider">Skills to Learn</h4>
                <div className="pill-container">
                  {studentData.skills.toLearn.map(skill => (
                    <span key={skill} className="skill-pill to-learn">{skill}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t">
              <h4 className="text-sm font-semibold text-muted mb-2 uppercase tracking-wider">Trainings Attended</h4>
              <ul className="training-list">
                {studentData.trainings.map((training, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm py-1">
                    <CheckCircle size={16} className="text-success mt-0.5" />
                    <span>{training}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
