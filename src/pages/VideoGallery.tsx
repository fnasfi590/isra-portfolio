import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';
import { VIDEOS } from '../data';
import { Video } from '../types';

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  // Close modal on escape key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setSelectedVideo(null);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20" onKeyDown={handleKeyDown}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Video Gallery</h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            A diverse collection of creative advertising campaigns, social media content, and visual storytelling projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {VIDEOS.map((video, index) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              index={index} 
              onClick={() => setSelectedVideo(video)} 
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-dark-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-video w-full bg-black flex items-center justify-center text-center p-6">
                {selectedVideo.videoUrl.endsWith('.mp4') || selectedVideo.videoUrl.endsWith('.webm') ? (
                  <video 
                    controls 
                    autoPlay 
                    className="w-full h-full object-contain"
                  >
                    <source src={selectedVideo.videoUrl} />
                    Your browser does not support the video tag.
                  </video>
                ) : selectedVideo.videoUrl.includes('drive.google.com') ? (
                  <div className="flex flex-col items-center justify-center h-full space-y-4">
                    <p className="text-gray-300">
                      To play a Google Drive video directly here, you need the direct embed link of the specific video (not the folder link).
                    </p>
                    <a 
                      href={selectedVideo.videoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-500 transition-colors"
                    >
                      Open in Google Drive
                    </a>
                  </div>
                ) : (
                  <iframe
                    src={selectedVideo.videoUrl}
                    className="w-full h-full border-0"
                    allow="autoplay; encrypted-media; fullscreen"
                    allowFullScreen
                  />
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-medium text-white mb-2">{selectedVideo.title}</h3>
                <p className="text-gray-400">{selectedVideo.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VideoCard({ video, index, onClick }: { video: Video, index: number, onClick: () => void }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  // Fallback to a placeholder URL if thumbnailUrl is not provided
  const placeholderImage = `https://images.unsplash.com/photo-${1550000000000 + index * 10000}?auto=format&fit=crop&q=80&w=600`;

  return (
    <motion.button 
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="group block text-left w-full"
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-dark-800 mb-4 border border-white/5 group-hover:border-white/20 transition-colors">
        {/* Skeleton Loader */}
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-dark-700" />
        )}
        
        <img 
          src={video.thumbnailUrl || placeholderImage}
          alt={video.title}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Play Icon Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-5 h-5 text-white ml-1" fill="currentColor" />
          </div>
        </div>

        {/* Duration Badge */}
        {video.duration && (
          <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded font-mono text-[10px] text-white backdrop-blur-sm">
            {video.duration}
          </div>
        )}
      </div>

      <div className="flex gap-4">
        {/* Optional Avatar for a more YouTube-like feel, can be removed if strictly minimalist */}
        <div className="w-10 h-10 rounded-full bg-dark-800 overflow-hidden flex-shrink-0 border border-white/5">
           <img src="https://artificial-moccasin-addcpso2.edgeone.app/isra%20pic%20.jpeg" alt="Isra Khalfa" className="w-full h-full object-cover" />
        </div>
        
        <div>
          <h3 className="font-medium text-white line-clamp-2 leading-tight mb-1 group-hover:text-primary-400 transition-colors">
            {video.title}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2 leading-snug">
            {video.description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
