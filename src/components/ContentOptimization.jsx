import React, { useState } from 'react';
import { Sparkles, Eye, Hash, FileText, Image, Wand2, Copy, Check } from 'lucide-react';

const ContentOptimization = ({ projects, setProjects }) => {
  const [selectedProject, setSelectedProject] = useState(projects[0] || null);
  const [optimizations, setOptimizations] = useState({
    captions: '',
    hooks: [],
    hashtags: [],
    description: '',
    thumbnails: []
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const generateOptimizations = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setOptimizations({
        captions: "🎥 Transform your content creation with AI! ✨ From concept to viral videos in minutes, not hours. Perfect for creators who want maximum impact with minimal effort. #ContentCreation #AIVideoMaking",
        hooks: [
          "The secret every content creator wishes they knew...",
          "This AI tool changed my entire content strategy",
          "From 0 to viral: My content creation transformation",
          "Why I'll never edit videos manually again"
        ],
        hashtags: [
          "#ContentCreator", "#VideoMarketing", "#AITools", "#SocialMediaGrowth",
          "#DigitalMarketing", "#VideoContent", "#CreatorEconomy", "#TechReview",
          "#ProductivityHacks", "#MarketingTips"
        ],
        description: "Discover how AI-powered video creation is revolutionizing content marketing. In this video, we explore the latest tools and techniques that are helping creators produce engaging content faster than ever before. Perfect for entrepreneurs, marketers, and content creators looking to scale their video production without compromising quality.",
        thumbnails: [
          { id: 1, url: "thumbnail-1.jpg", style: "Bold text overlay" },
          { id: 2, url: "thumbnail-2.jpg", style: "Face + emotion" },
          { id: 3, url: "thumbnail-3.jpg", style: "Before/after split" }
        ]
      });
      setIsGenerating(false);
    }, 2000);
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const CopyButton = ({ text, field, className = "" }) => (
    <button
      onClick={() => copyToClipboard(text, field)}
      className={`p-2 text-text-secondary hover:text-text-primary transition-colors ${className}`}
      title="Copy to clipboard"
    >
      {copiedField === field ? (
        <Check className="h-4 w-4 text-green-500" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
    </button>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Intelligent Content Optimization</h1>
        <p className="mt-2 text-text-secondary">
          Generate AI-driven captions, hooks, hashtags, and thumbnails to maximize engagement
        </p>
      </div>

      {/* Project Selection */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-text-primary">Select Project</h2>
            <p className="text-text-secondary">Choose a project to optimize content for</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Generate Button */}
            <div className="card text-center">
              <Sparkles className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">AI Content Generator</h3>
              <p className="text-text-secondary mb-6">
                Generate optimized content elements for "{selectedProject.name}"
              </p>
              <button
                onClick={generateOptimizations}
                disabled={isGenerating}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                <Wand2 className={`h-5 w-5 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? 'Generating...' : 'Generate AI Content'}</span>
              </button>
            </div>

            {/* Generated Content */}
            {optimizations.captions && (
              <div className="space-y-6">
                {/* Captions */}
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold text-text-primary">AI-Generated Caption</h3>
                    </div>
                    <CopyButton text={optimizations.captions} field="captions" />
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-text-primary">{optimizations.captions}</p>
                  </div>
                </div>

                {/* Hooks */}
                <div className="card">
                  <div className="flex items-center space-x-3 mb-4">
                    <Eye className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold text-text-primary">Engaging Hooks</h3>
                  </div>
                  <div className="space-y-3">
                    {optimizations.hooks.map((hook, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <p className="text-text-primary flex-1">{hook}</p>
                        <CopyButton text={hook} field={`hook-${index}`} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold text-text-primary">SEO Description</h3>
                    </div>
                    <CopyButton text={optimizations.description} field="description" />
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-text-primary">{optimizations.description}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Hashtags */}
            {optimizations.hashtags.length > 0 && (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Hash className="h-6 w-6 text-primary" />
                    <h3 className="text-lg font-semibold text-text-primary">Hashtags</h3>
                  </div>
                  <CopyButton 
                    text={optimizations.hashtags.join(' ')} 
                    field="hashtags" 
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {optimizations.hashtags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Thumbnails */}
            {optimizations.thumbnails.length > 0 && (
              <div className="card">
                <div className="flex items-center space-x-3 mb-4">
                  <Image className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-semibold text-text-primary">AI Thumbnails</h3>
                </div>
                <div className="space-y-3">
                  {optimizations.thumbnails.map((thumbnail) => (
                    <div key={thumbnail.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="w-full h-24 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg mb-2 flex items-center justify-center">
                        <Image className="h-8 w-8 text-white" />
                      </div>
                      <p className="text-sm font-medium text-text-primary">{thumbnail.style}</p>
                      <button className="text-xs text-primary hover:text-blue-600 mt-1">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Optimization Tips */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Optimization Tips</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <p className="text-sm text-text-secondary">
                    Use hooks in the first 3 seconds to capture attention
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <p className="text-sm text-text-secondary">
                    Mix trending and niche hashtags for better reach
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <p className="text-sm text-text-secondary">
                    Test different thumbnails to see what performs best
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <p className="text-sm text-text-secondary">
                    Keep descriptions under 125 characters for mobile optimization
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentOptimization;