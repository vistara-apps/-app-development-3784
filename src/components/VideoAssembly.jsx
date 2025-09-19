import React, { useState } from 'react';
import { Upload, Video, Image, Music, Plus, X, Play } from 'lucide-react';

const VideoAssembly = ({ projects, setProjects }) => {
  const [activeProject, setActiveProject] = useState(null);
  const [uploadedAssets, setUploadedAssets] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  const templates = [
    { id: 'modern', name: 'Modern Split', preview: '🎬' },
    { id: 'minimal', name: 'Minimal Clean', preview: '📱' },
    { id: 'dynamic', name: 'Dynamic Motion', preview: '⚡' },
    { id: 'corporate', name: 'Corporate Pro', preview: '💼' },
  ];

  const mockAssets = [
    { id: 1, type: 'video', name: 'intro-clip.mp4', duration: '0:05' },
    { id: 2, type: 'image', name: 'logo.png', size: '256KB' },
    { id: 3, type: 'audio', name: 'background-music.mp3', duration: '2:30' },
  ];

  const handleCreateProject = () => {
    const newProject = {
      id: Date.now(),
      name: `Project ${projects.length + 1}`,
      status: 'in-progress',
      creationDate: new Date().toISOString().split('T')[0],
      videoUrl: null,
      assets: uploadedAssets
    };
    setProjects([...projects, newProject]);
    setActiveProject(newProject);
  };

  const handleAssetUpload = (type) => {
    // Simulate file upload
    const newAsset = {
      id: Date.now(),
      type,
      name: `${type}-${uploadedAssets.length + 1}.${type === 'video' ? 'mp4' : type === 'image' ? 'jpg' : 'mp3'}`,
      duration: type === 'video' || type === 'audio' ? '0:30' : undefined,
      size: type === 'image' ? '1.2MB' : undefined
    };
    setUploadedAssets([...uploadedAssets, newAsset]);
  };

  const generateVideo = () => {
    if (activeProject) {
      const updatedProjects = projects.map(p => 
        p.id === activeProject.id 
          ? { ...p, status: 'completed', videoUrl: 'generated-video.mp4' }
          : p
      );
      setProjects(updatedProjects);
      alert('Video generated successfully!');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">AI-Powered Video Assembly</h1>
        <p className="mt-2 text-text-secondary">
          Automate the process of assembling video clips, images, and audio into cohesive videos
        </p>
      </div>

      {/* Project Selection or Creation */}
      {!activeProject ? (
        <div className="card text-center">
          <Video className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-text-primary mb-2">Create New Project</h2>
          <p className="text-text-secondary mb-6">Start assembling your video with AI automation</p>
          <button onClick={handleCreateProject} className="btn-primary">
            Start New Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Asset Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Area */}
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4">Upload Media Assets</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <button
                  onClick={() => handleAssetUpload('video')}
                  className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors text-center"
                >
                  <Video className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-medium text-text-primary">Upload Video</p>
                  <p className="text-sm text-text-secondary">MP4, MOV, AVI</p>
                </button>
                
                <button
                  onClick={() => handleAssetUpload('image')}
                  className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors text-center"
                >
                  <Image className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-medium text-text-primary">Upload Image</p>
                  <p className="text-sm text-text-secondary">JPG, PNG, GIF</p>
                </button>
                
                <button
                  onClick={() => handleAssetUpload('audio')}
                  className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors text-center"
                >
                  <Music className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="font-medium text-text-primary">Upload Audio</p>
                  <p className="text-sm text-text-secondary">MP3, WAV</p>
                </button>
              </div>

              {/* Uploaded Assets */}
              {uploadedAssets.length > 0 && (
                <div>
                  <h4 className="font-medium text-text-primary mb-3">Uploaded Assets</h4>
                  <div className="space-y-2">
                    {uploadedAssets.map((asset) => (
                      <div key={asset.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {asset.type === 'video' && <Video className="h-5 w-5 text-blue-500" />}
                          {asset.type === 'image' && <Image className="h-5 w-5 text-green-500" />}
                          {asset.type === 'audio' && <Music className="h-5 w-5 text-purple-500" />}
                          <div>
                            <p className="font-medium text-text-primary">{asset.name}</p>
                            <p className="text-sm text-text-secondary">
                              {asset.duration || asset.size}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => setUploadedAssets(uploadedAssets.filter(a => a.id !== asset.id))}
                          className="p-1 text-text-secondary hover:text-red-500"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Template Selection */}
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4">Choose Template</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`p-4 border-2 rounded-lg transition-colors text-center ${
                      selectedTemplate === template.id
                        ? 'border-primary bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{template.preview}</div>
                    <p className="font-medium text-text-primary">{template.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            {uploadedAssets.length > 0 && (
              <button
                onClick={generateVideo}
                className="w-full btn-primary py-4 text-lg flex items-center justify-center space-x-2"
              >
                <Play className="h-6 w-6" />
                <span>Generate Video with AI</span>
              </button>
            )}
          </div>

          {/* Preview/Settings Panel */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4">Project Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Project Name
                  </label>
                  <input
                    type="text"
                    value={activeProject.name}
                    onChange={(e) => setActiveProject({...activeProject, name: e.target.value})}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Video Duration
                  </label>
                  <select className="input-field">
                    <option>Auto (Based on content)</option>
                    <option>15 seconds</option>
                    <option>30 seconds</option>
                    <option>60 seconds</option>
                    <option>Custom</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Aspect Ratio
                  </label>
                  <select className="input-field">
                    <option>16:9 (Landscape)</option>
                    <option>9:16 (Portrait)</option>
                    <option>1:1 (Square)</option>
                    <option>4:5 (Instagram)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Royalty-Free Media Library */}
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4">Media Library</h3>
              
              <div className="space-y-3">
                {mockAssets.map((asset) => (
                  <div key={asset.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {asset.type === 'video' && <Video className="h-4 w-4 text-blue-500" />}
                      {asset.type === 'image' && <Image className="h-4 w-4 text-green-500" />}
                      {asset.type === 'audio' && <Music className="h-4 w-4 text-purple-500" />}
                      <div>
                        <p className="text-sm font-medium text-text-primary">{asset.name}</p>
                        <p className="text-xs text-text-secondary">
                          {asset.duration || asset.size}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleAssetUpload(asset.type)}
                      className="p-1 text-primary hover:text-blue-600"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoAssembly;