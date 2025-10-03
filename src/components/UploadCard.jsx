import React, { useRef, useState } from 'react';
import { Upload, X, Edit3, CheckCircle, AlertCircle } from 'lucide-react';
import Button from './Button';

const UploadCard = ({ 
  variant = 'empty', 
  imageFile = null, 
  onImageSelect, 
  onImageRemove,
  onSolve,
  isProcessing = false,
  processingStep = '',
  error = null
}) => {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      onImageSelect?.(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  if (variant === 'processing') {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-surface border-2 border-border rounded-lg p-8 text-center animate-scale-in">
          <div className="flex flex-col items-center space-y-4">
            {/* Processing Spinner */}
            <div className="relative">
              <div className="w-16 h-16 border-4 border-border rounded-full animate-spin">
                <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-text">Processing your homework...</h3>
              <p className="text-text-muted">{processingStep}</p>
            </div>
            
            {/* Progress Steps */}
            <div className="w-full max-w-sm space-y-2">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm text-text">Image uploaded</span>
              </div>
              <div className="flex items-center space-x-2">
                {processingStep.includes('OCR') ? (
                  <div className="w-4 h-4 border-2 border-primary rounded-full animate-spin border-t-transparent"></div>
                ) : (
                  <CheckCircle className="w-4 h-4 text-success" />
                )}
                <span className="text-sm text-text">Reading handwriting...</span>
              </div>
              <div className="flex items-center space-x-2">
                {processingStep.includes('AI') ? (
                  <div className="w-4 h-4 border-2 border-primary rounded-full animate-spin border-t-transparent"></div>
                ) : processingStep.includes('OCR') ? (
                  <div className="w-4 h-4 border-2 border-border rounded-full"></div>
                ) : (
                  <CheckCircle className="w-4 h-4 text-success" />
                )}
                <span className="text-sm text-text">Generating solution...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'preview' && imageFile) {
    return (
      <div className="w-full max-w-2xl mx-auto space-y-4">
        <div className="bg-surface border-2 border-border rounded-lg p-4 animate-scale-in">
          <div className="relative">
            <img 
              src={URL.createObjectURL(imageFile)} 
              alt="Homework preview"
              className="w-full h-64 object-contain rounded-md bg-bg"
            />
            
            {/* Action Buttons */}
            <div className="absolute top-2 right-2 flex space-x-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 bg-surface-hover rounded-md hover:bg-border transition-colors"
                title="Change image"
              >
                <Edit3 className="w-4 h-4 text-text" />
              </button>
              <button
                onClick={onImageRemove}
                className="p-2 bg-error hover:bg-red-700 rounded-md transition-colors"
                title="Remove image"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-text-muted">
              <p>{imageFile.name}</p>
              <p>{(imageFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            
            <Button 
              variant="primary" 
              size="lg" 
              onClick={onSolve}
              className="w-full sm:w-auto"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Solve It!
            </Button>
          </div>
        </div>
        
        {error && (
          <div className="bg-error/10 border border-error rounded-lg p-4 animate-slide-up">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-error" />
              <p className="text-error">{error}</p>
            </div>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileSelect(e.target.files[0])}
          className="hidden"
        />
      </div>
    );
  }

  // Empty state
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div 
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer ${
          dragOver 
            ? 'border-primary bg-primary/5 shadow-glow' 
            : 'border-border hover:border-primary/50 hover:bg-surface/50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-surface border border-border rounded-full flex items-center justify-center">
            <Upload className="w-8 h-8 text-text-muted" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-text">
              Stuck on homework? Snap a pic, get unstuck in 5 seconds
            </h3>
            <p className="text-text-muted max-w-md">
              Upload a photo of your math or physics problem. Works with messy handwriting, crossed-out work, and margin notes.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button variant="primary" size="lg">
              <Upload className="w-5 h-5 mr-2" />
              Choose Photo
            </Button>
            <span className="text-sm text-text-muted">or drag and drop</span>
          </div>
          
          <p className="text-xs text-text-muted">
            Supports JPG, PNG, HEIC • Max 10MB
          </p>
        </div>
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => handleFileSelect(e.target.files[0])}
        className="hidden"
      />
    </div>
  );
};

export default UploadCard;