import React from 'react';
import { Plus, Video, TrendingUp, Users, DollarSign } from 'lucide-react';

const Dashboard = ({ projects, setActiveView }) => {
  const stats = [
    { name: 'Total Videos', value: '127', icon: Video, change: '+12%' },
    { name: 'Views This Month', value: '2.4M', icon: TrendingUp, change: '+23%' },
    { name: 'Active Collaborators', value: '8', icon: Users, change: '+2' },
    { name: 'Revenue', value: '$12,847', icon: DollarSign, change: '+18%' },
  ];

  const recentProjects = projects.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Dashboard</h1>
          <p className="mt-2 text-text-secondary">
            Automate your video creation and distribution for maximum reach and revenue
          </p>
        </div>
        <button
          onClick={() => setActiveView('video-assembly')}
          className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                  <p className="text-sm text-accent mt-1">{stat.change}</p>
                </div>
                <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          onClick={() => setActiveView('video-assembly')}
          className="card hover:shadow-lg transition-shadow duration-200 text-left"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Video className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">AI Video Assembly</h3>
              <p className="text-sm text-text-secondary">Create videos with AI automation</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setActiveView('content-optimization')}
          className="card hover:shadow-lg transition-shadow duration-200 text-left"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Content Optimization</h3>
              <p className="text-sm text-text-secondary">AI-powered captions and SEO</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setActiveView('distribution')}
          className="card hover:shadow-lg transition-shadow duration-200 text-left"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Multi-Platform Sharing</h3>
              <p className="text-sm text-text-secondary">Schedule across all platforms</p>
            </div>
          </div>
        </button>
      </div>

      {/* Recent Projects */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-text-primary">Recent Projects</h2>
          <button
            onClick={() => setActiveView('video-assembly')}
            className="text-primary hover:text-blue-600 font-medium"
          >
            View All
          </button>
        </div>
        
        {recentProjects.length > 0 ? (
          <div className="space-y-4">
            {recentProjects.map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-medium text-text-primary">{project.name}</h3>
                  <p className="text-sm text-text-secondary">Created {project.creationDate}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {project.status}
                  </span>
                  <button className="text-primary hover:text-blue-600">
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Video className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No projects yet. Create your first video project!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;