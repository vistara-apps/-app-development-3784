import React, { useState } from 'react';
import { Share2, Calendar, Clock, CheckCircle, AlertCircle, Settings } from 'lucide-react';

const Distribution = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(projects[0] || null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [scheduleType, setScheduleType] = useState('now');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const platforms = [
    { id: 'youtube', name: 'YouTube', color: 'bg-red-500', icon: '📺', connected: true },
    { id: 'tiktok', name: 'TikTok', color: 'bg-black', icon: '🎵', connected: true },
    { id: 'instagram', name: 'Instagram', color: 'bg-pink-500', icon: '📷', connected: false },
    { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-600', icon: '💼', connected: true },
    { id: 'twitter', name: 'Twitter', color: 'bg-blue-400', icon: '🐦', connected: false },
    { id: 'facebook', name: 'Facebook', color: 'bg-blue-700', icon: '👥', connected: true },
  ];

  const scheduledPosts = [
    {
      id: 1,
      project: 'Summer Campaign 2024',
      platforms: ['YouTube', 'TikTok'],
      scheduledFor: '2024-01-20 14:30',
      status: 'scheduled'
    },
    {
      id: 2,
      project: 'Product Launch Video',
      platforms: ['LinkedIn', 'Facebook'],
      scheduledFor: '2024-01-18 09:00',
      status: 'published'
    }
  ];

  const togglePlatform = (platformId) => {
    const platform = platforms.find(p => p.id === platformId);
    if (!platform.connected) return;

    setSelectedPlatforms(prev => 
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handlePublish = () => {
    if (selectedPlatforms.length === 0) {
      alert('Please select at least one platform');
      return;
    }

    if (scheduleType === 'schedule' && (!scheduledDate || !scheduledTime)) {
      alert('Please set a schedule date and time');
      return;
    }

    const action = scheduleType === 'now' ? 'Published' : 'Scheduled';
    alert(`${action} successfully to ${selectedPlatforms.length} platform(s)!`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Cross-Platform Distribution</h1>
        <p className="mt-2 text-text-secondary">
          Publish and schedule your videos across multiple social media platforms
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Distribution Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Selection */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Select Project</h2>
            <select 
              className="input-field w-full"
              value={selectedProject?.id || ''}
              onChange={(e) => {
                const project = projects.find(p => p.id === parseInt(e.target.value));
                setSelectedProject(project);
              }}
            >
              {projects.map(project => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
            
            {selectedProject && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">{selectedProject.name}</p>
                    <p className="text-sm text-text-secondary">Created {selectedProject.creationDate}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedProject.status === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedProject.status}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Platform Selection */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Select Platforms</h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => togglePlatform(platform.id)}
                  disabled={!platform.connected}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    !platform.connected
                      ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-50'
                      : selectedPlatforms.includes(platform.id)
                        ? 'border-primary bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">{platform.icon}</div>
                    <p className="font-medium text-text-primary">{platform.name}</p>
                    <div className="flex items-center justify-center mt-2">
                      {platform.connected ? (
                        <div className="flex items-center text-green-600">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          <span className="text-xs">Connected</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-text-secondary">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          <span className="text-xs">Not connected</span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {selectedPlatforms.length > 0 && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  Selected: {selectedPlatforms.map(id => platforms.find(p => p.id === id)?.name).join(', ')}
                </p>
              </div>
            )}
          </div>

          {/* Scheduling Options */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Publishing Options</h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="scheduleType"
                    value="now"
                    checked={scheduleType === 'now'}
                    onChange={(e) => setScheduleType(e.target.value)}
                    className="text-primary"
                  />
                  <span className="font-medium text-text-primary">Publish Now</span>
                </label>
                
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="scheduleType"
                    value="schedule"
                    checked={scheduleType === 'schedule'}
                    onChange={(e) => setScheduleType(e.target.value)}
                    className="text-primary"
                  />
                  <span className="font-medium text-text-primary">Schedule for Later</span>
                </label>
              </div>

              {scheduleType === 'schedule' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="input-field"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Publish Button */}
          <button
            onClick={handlePublish}
            disabled={!selectedProject || selectedPlatforms.length === 0}
            className="w-full btn-primary py-4 text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Share2 className="h-6 w-6" />
            <span>
              {scheduleType === 'now' ? 'Publish Now' : 'Schedule Post'}
            </span>
          </button>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Platform Settings */}
          <div className="card">
            <div className="flex items-center space-x-3 mb-4">
              <Settings className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-semibold text-text-primary">Platform Settings</h3>
            </div>
            
            <div className="space-y-3">
              {platforms.filter(p => !p.connected).map(platform => (
                <div key={platform.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{platform.icon}</span>
                    <span className="font-medium text-text-primary">{platform.name}</span>
                  </div>
                  <button className="text-primary hover:text-blue-600 text-sm font-medium">
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Scheduled Posts */}
          <div className="card">
            <div className="flex items-center space-x-3 mb-4">
              <Calendar className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-semibold text-text-primary">Scheduled Posts</h3>
            </div>
            
            <div className="space-y-3">
              {scheduledPosts.map(post => (
                <div key={post.id} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-text-primary text-sm">{post.project}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.status === 'published' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {post.status}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary mb-2">
                    {post.platforms.join(', ')}
                  </p>
                  <div className="flex items-center text-xs text-text-secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    <span>{post.scheduledFor}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Publishing Tips */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Best Times to Post</h3>
            <div className="space-y-3">
              <div>
                <p className="font-medium text-text-primary text-sm">YouTube</p>
                <p className="text-xs text-text-secondary">2-4 PM, 6-9 PM</p>
              </div>
              <div>
                <p className="font-medium text-text-primary text-sm">TikTok</p>
                <p className="text-xs text-text-secondary">6-10 AM, 7-9 PM</p>
              </div>
              <div>
                <p className="font-medium text-text-primary text-sm">LinkedIn</p>
                <p className="text-xs text-text-secondary">8-10 AM, 12-2 PM</p>
              </div>
              <div>
                <p className="font-medium text-text-primary text-sm">Instagram</p>
                <p className="text-xs text-text-secondary">11 AM-1 PM, 5-7 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Distribution;