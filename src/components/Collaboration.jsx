import React, { useState } from 'react';
import { Users, MessageCircle, CheckCircle, Clock, Plus, UserPlus, Send } from 'lucide-react';

const Collaboration = ({ projects, setProjects }) => {
  const [selectedProject, setSelectedProject] = useState(projects[0] || null);
  const [activeTab, setActiveTab] = useState('overview');
  const [newComment, setNewComment] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');

  const collaborators = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      role: 'Editor',
      avatar: 'SJ',
      status: 'active',
      lastActive: '2 hours ago'
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'mike@example.com',
      role: 'Reviewer',
      avatar: 'MC',
      status: 'active',
      lastActive: '1 day ago'
    },
    {
      id: 3,
      name: 'Emma Davis',
      email: 'emma@example.com',
      role: 'Designer',
      avatar: 'ED',
      status: 'pending',
      lastActive: 'Never'
    }
  ];

  const comments = [
    {
      id: 1,
      author: 'Sarah Johnson',
      avatar: 'SJ',
      message: 'The intro sequence looks great! Could we adjust the timing on the logo animation?',
      timestamp: '2024-01-15 14:30',
      replies: [
        {
          id: 2,
          author: 'You',
          avatar: 'JD',
          message: 'Good catch! I\'ll extend it by 0.5 seconds.',
          timestamp: '2024-01-15 14:45'
        }
      ]
    },
    {
      id: 3,
      author: 'Mike Chen',
      avatar: 'MC',
      message: 'Ready for final review. All changes have been implemented.',
      timestamp: '2024-01-15 16:15',
      replies: []
    }
  ];

  const approvalStages = [
    {
      id: 1,
      name: 'Content Review',
      assignee: 'Sarah Johnson',
      status: 'completed',
      completedAt: '2024-01-14 10:30',
      notes: 'Content structure and messaging approved.'
    },
    {
      id: 2,
      name: 'Design Review',
      assignee: 'Emma Davis',
      status: 'in-progress',
      completedAt: null,
      notes: null
    },
    {
      id: 3,
      name: 'Final Approval',
      assignee: 'Mike Chen',
      status: 'pending',
      completedAt: null,
      notes: null
    }
  ];

  const handleInviteCollaborator = () => {
    if (inviteEmail) {
      alert(`Invitation sent to ${inviteEmail}`);
      setInviteEmail('');
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      // In a real app, this would add to the comments array
      alert('Comment added successfully!');
      setNewComment('');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-gray-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Collaboration & Workflows</h1>
        <p className="mt-2 text-text-secondary">
          Streamline team collaboration with built-in approval stages and feedback tools
        </p>
      </div>

      {/* Project Selection */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-text-primary">Project Collaboration</h2>
            <p className="text-text-secondary">Manage team collaboration for your projects</p>
          </div>
          <select 
            className="mt-4 sm:mt-0 input-field sm:w-64"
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
        </div>
      </div>

      {selectedProject && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                {['overview', 'comments', 'approvals'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                      activeTab === tab
                        ? 'border-primary text-primary'
                        : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Project Status */}
                <div className="card">
                  <h3 className="text-xl font-semibold text-text-primary mb-4">Project Overview</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">3</div>
                      <div className="text-sm text-text-secondary">Collaborators</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-600">2</div>
                      <div className="text-sm text-text-secondary">Pending Approvals</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">5</div>
                      <div className="text-sm text-text-secondary">Comments Resolved</div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="card">
                  <h3 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-text-primary">Sarah Johnson completed Content Review</p>
                        <p className="text-sm text-text-secondary">2 hours ago</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <MessageCircle className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-text-primary">Mike Chen added a comment</p>
                        <p className="text-sm text-text-secondary">4 hours ago</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <UserPlus className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-text-primary">Emma Davis was invited to the project</p>
                        <p className="text-sm text-text-secondary">1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Comments Tab */}
            {activeTab === 'comments' && (
              <div className="space-y-6">
                {/* Add Comment */}
                <div className="card">
                  <h3 className="text-xl font-semibold text-text-primary mb-4">Add Comment</h3>
                  
                  <div className="flex space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">JD</span>
                    </div>
                    <div className="flex-1">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share your feedback or ask a question..."
                        rows={3}
                        className="input-field mb-3"
                      />
                      <button
                        onClick={handleAddComment}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <Send className="h-4 w-4" />
                        <span>Post Comment</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="card">
                      <div className="flex space-x-4">
                        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-medium">{comment.avatar}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-medium text-text-primary">{comment.author}</span>
                            <span className="text-sm text-text-secondary">{comment.timestamp}</span>
                          </div>
                          <p className="text-text-primary mb-3">{comment.message}</p>
                          
                          {/* Replies */}
                          {comment.replies.length > 0 && (
                            <div className="space-y-3 ml-4 border-l-2 border-gray-200 pl-4">
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="flex space-x-3">
                                  <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs font-medium">{reply.avatar}</span>
                                  </div>
                                  <div>
                                    <div className="flex items-center space-x-2 mb-1">
                                      <span className="font-medium text-text-primary text-sm">{reply.author}</span>
                                      <span className="text-xs text-text-secondary">{reply.timestamp}</span>
                                    </div>
                                    <p className="text-text-primary text-sm">{reply.message}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          <button className="text-primary hover:text-blue-600 text-sm mt-2">
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Approvals Tab */}
            {activeTab === 'approvals' && (
              <div className="space-y-6">
                <div className="card">
                  <h3 className="text-xl font-semibold text-text-primary mb-4">Approval Workflow</h3>
                  
                  <div className="space-y-4">
                    {approvalStages.map((stage, index) => (
                      <div key={stage.id} className="flex items-start space-x-4">
                        <div className="flex flex-col items-center">
                          {getStatusIcon(stage.status)}
                          {index < approvalStages.length - 1 && (
                            <div className="w-px h-8 bg-gray-300 mt-2"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-text-primary">{stage.name}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              stage.status === 'completed' 
                                ? 'bg-green-100 text-green-800'
                                : stage.status === 'in-progress'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-gray-100 text-gray-800'
                            }`}>
                              {stage.status.replace('-', ' ')}
                            </span>
                          </div>
                          <p className="text-sm text-text-secondary">Assigned to: {stage.assignee}</p>
                          {stage.completedAt && (
                            <p className="text-sm text-text-secondary">Completed: {stage.completedAt}</p>
                          )}
                          {stage.notes && (
                            <p className="text-sm text-text-primary mt-2">{stage.notes}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Collaborators */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-semibold text-text-primary">Collaborators</h3>
                </div>
              </div>
              
              <div className="space-y-3">
                {collaborators.map((collaborator) => (
                  <div key={collaborator.id} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">{collaborator.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-primary text-sm">{collaborator.name}</p>
                      <p className="text-xs text-text-secondary">{collaborator.role}</p>
                    </div>
                    <span className={`w-2 h-2 rounded-full ${
                      collaborator.status === 'active' ? 'bg-green-400' : 'bg-gray-300'
                    }`}></span>
                  </div>
                ))}
              </div>
            </div>

            {/* Invite Collaborator */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Invite Collaborator</h3>
              
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="input-field"
                />
                <select className="input-field">
                  <option>Viewer</option>
                  <option>Editor</option>
                  <option>Reviewer</option>
                  <option>Admin</option>
                </select>
                <button
                  onClick={handleInviteCollaborator}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Send Invitation</span>
                </button>
              </div>
            </div>

            {/* Project Settings */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Workflow Settings</h3>
              
              <div className="space-y-4">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm text-text-primary">Require approval before publishing</span>
                </label>
                
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm text-text-primary">Email notifications for comments</span>
                </label>
                
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-text-primary">Auto-assign reviewers</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collaboration;