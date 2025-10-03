import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, X, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadCard = ({ onUploadComplete }) => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = {
          url: e.target.result,
          file: file,
          name: file.name
        };
        setUploadedImage(imageData);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif']
    },
    multiple: false
  });

  const handleSolve = () => {
    if (uploadedImage) {
      setIsProcessing(true);
      // Store pending upload for payment retry
      localStorage.setItem('pendingUpload', JSON.stringify(uploadedImage));
      onUploadComplete(uploadedImage);
    }
  };

  const removeImage = () => {
    setUploadedImage(null);
    setIsProcessing(false);
  };

  if (isProcessing) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-surface border-2 border-border rounded-lg p-8 text-center"
      >
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <h3 className="text-lg font-semibold mb-2">Solving your problem...</h3>
        <p className="text-text-muted">OCR + AI working their magic</p>
      </motion.div>
    );
  }

  if (uploadedImage) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-surface border-2 border-border rounded-lg p-6"
      >
        <div className="relative">
          <img
            src={uploadedImage.url}
            alt="Uploaded homework"
            className="w-full max-h-96 object-contain rounded-md"
          />
          <button
            onClick={removeImage}
            className="absolute top-2 right-2 p-1 bg-bg/80 rounded-full hover:bg-bg transition-colors"
          >
            <X className="h-4 w-4 text-text" />
          </button>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-text-muted mb-4">Looks good?</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={removeImage}
              className="px-4 py-2 border border-border rounded-md hover:bg-surface-hover transition-colors"
            >
              Retake
            </button>
            <button
              onClick={handleSolve}
              className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors font-medium"
            >
              Solve It
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      {...getRootProps()}
      className={`
        bg-surface border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all
        ${isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-surface-hover'}
      `}
    >
      <input {...getInputProps()} />
      
      <div className="mb-4">
        {isDragActive ? (
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="mx-auto h-16 w-16 text-primary"
          >
            <Upload className="h-full w-full" />
          </motion.div>
        ) : (
          <div className="mx-auto h-16 w-16 text-text-muted">
            <ImageIcon className="h-full w-full" />
          </div>
        )}
      </div>
      
      <h3 className="text-lg font-semibold mb-2">
        {isDragActive ? 'Drop your homework here' : 'Upload your homework'}
      </h3>
      
      <p className="text-text-muted mb-4">
        Drag and drop an image, or click to select
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors">
          <ImageIcon className="h-4 w-4 mr-2" />
          Choose File
        </button>
        <button className="inline-flex items-center px-4 py-2 border border-border rounded-md hover:bg-surface-hover transition-colors">
          <Camera className="h-4 w-4 mr-2" />
          Take Photo
        </button>
      </div>
      
      <p className="text-xs text-text-muted mt-3">
        Supports JPG, PNG, GIF up to 10MB
      </p>
    </motion.div>
  );
};

export default UploadCard;