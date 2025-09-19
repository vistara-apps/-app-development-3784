import React, { useState } from 'react';
import { BarChart3, TrendingUp, Eye, Heart, Share, DollarSign, Calendar, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  const performanceData = [
    { date: 'Jan 1', views: 2400, engagement: 1200, revenue: 240 },
    { date: 'Jan 8', views: 3200, engagement: 1800, revenue: 320 },
    { date: 'Jan 15', views: 2800, engagement: 1400, revenue: 280 },
    { date: 'Jan 22', views: 4100, engagement: 2300, revenue: 410 },
    { date: 'Jan 29', views: 3800, engagement: 2100, revenue: 380 },
    { date: 'Feb 5', views: 4500, engagement: 2800, revenue: 450 },
    { date: 'Feb 12', views: 5200, engagement: 3200, revenue: 520 },
  ];

  const platformData = [
    { name: 'YouTube', value: 45, color: '#FF0000' },
    { name: 'TikTok', value: 25, color: '#000000' },
    { name: 'Instagram', value: 20, color: '#E4405F' },
    { name: 'LinkedIn', value: 10, color: '#0A66C2' },
  ];

  const topVideos = [
    {
      id: 1,
      title: 'How to Create Viral Content in 2024',
      views: 125400,
      engagement: 8.5,
      revenue: 2840,
      platform: 'YouTube'
    },
    {
      id: 2,
      title: 'AI Tools Every Creator Needs',
      views: 89200,
      engagement: 12.3,
      revenue: 1960,
      platform: 'TikTok'
    },
    {
      id: 3,
      title: 'Behind the Scenes: Video Production',
      views: 67800,
      engagement: 6.7,
      revenue: 1580,
      platform: 'Instagram'
    },
  ];

  const metrics = [
    {
      name: 'Total Views',
      value: '2.4M',
      change: '+23%',
      trend: 'up',
      icon: Eye
    },
    {
      name: 'Engagement Rate',
      value: '8.7%',
      change: '+12%',
      trend: 'up',
      icon: Heart
    },
    {
      name: 'Total Revenue',
      value: '$12,847',
      change: '+18%',
      trend: 'up',
      icon: DollarSign
    },
    {
      name: 'Avg. Watch Time',
      value: '3:42',
      change: '-5%',
      trend: 'down',
      icon: BarChart3
    }
  ];

  const exportData = () => {
    alert('Analytics data exported successfully!');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Analytics Dashboard</h1>
          <p className="mt-2 text-text-secondary">
            Track performance, engagement, and revenue across all platforms
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field w-auto"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button
            onClick={exportData}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{metric.name}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className={`h-4 w-4 mr-1 ${
                      metric.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className={`text-sm font-medium ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Chart */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-text-primary">Performance Overview</h2>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="input-field w-auto"
              >
                <option value="all">All Platforms</option>
                <option value="youtube">YouTube</option>
                <option value="tiktok">TikTok</option>
                <option value="instagram">Instagram</option>
                <option value="linkedin">LinkedIn</option>
              </select>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#3B82F6" 
                    strokeWidth={3}
                    name="Views"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    name="Engagement"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Platform Distribution</h3>
            
            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={platformData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {platformData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="space-y-2">
              {platformData.map((platform) => (
                <div key={platform.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: platform.color }}
                    ></div>
                    <span className="text-sm text-text-primary">{platform.name}</span>
                  </div>
                  <span className="text-sm font-medium text-text-primary">{platform.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="card">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Revenue Trend</h3>
            
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                  <Bar dataKey="revenue" fill="#10B981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Videos */}
      <div className="card">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Top Performing Videos</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Video Title</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Platform</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Views</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Engagement</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topVideos.map((video) => (
                <tr key={video.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <p className="font-medium text-text-primary">{video.title}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                      {video.platform}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-primary">
                    {video.views.toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-text-primary">{video.engagement}%</span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${Math.min(video.engagement * 8, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-green-600">
                    ${video.revenue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights & Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Key Insights</h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium text-text-primary">YouTube shows strongest growth</p>
                <p className="text-sm text-text-secondary">45% increase in views this month</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium text-text-primary">TikTok has highest engagement</p>
                <p className="text-sm text-text-secondary">12.3% average engagement rate</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium text-text-primary">Revenue growth accelerating</p>
                <p className="text-sm text-text-secondary">18% increase month-over-month</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Recommendations</h3>
          
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="font-medium text-blue-800 mb-1">Optimize for TikTok</p>
              <p className="text-sm text-blue-600">Create more short-form content to capitalize on high engagement rates</p>
            </div>
            
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="font-medium text-green-800 mb-1">Expand YouTube presence</p>
              <p className="text-sm text-green-600">YouTube growth trend suggests increased investment could yield higher returns</p>
            </div>
            
            <div className="p-3 bg-purple-50 rounded-lg">
              <p className="font-medium text-purple-800 mb-1">Cross-platform strategy</p>
              <p className="text-sm text-purple-600">Repurpose top-performing content across all platforms</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;