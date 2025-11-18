// Porsche Hero Section - JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

  // Video Control Functionality
  const videoButton = document.getElementById('videoButton');
  const heroVideo = document.getElementById('heroVideo');
  const iconPause = document.querySelector('.icon-pause');
  const iconPlay = document.querySelector('.icon-play');

  let isPlaying = true;

  // Toggle video play/pause
  function toggleVideo() {
    if (isPlaying) {
      heroVideo.pause();
      iconPause.style.display = 'none';
      iconPlay.style.display = 'block';
      videoButton.setAttribute('aria-label', 'Play Video');
      isPlaying = false;
    } else {
      heroVideo.play();
      iconPause.style.display = 'block';
      iconPlay.style.display = 'none';
      videoButton.setAttribute('aria-label', 'Pause Video');
      isPlaying = true;
    }
  }

  // Add click event to video button
  if (videoButton && heroVideo) {
    videoButton.addEventListener('click', toggleVideo);
  }

  // Handle video events
  heroVideo.addEventListener('play', function() {
    if (!isPlaying) {
      isPlaying = true;
      iconPause.style.display = 'block';
      iconPlay.style.display = 'none';
      videoButton.setAttribute('aria-label', 'Pause Video');
    }
  });

  heroVideo.addEventListener('pause', function() {
    if (isPlaying) {
      isPlaying = false;
      iconPause.style.display = 'none';
      iconPlay.style.display = 'block';
      videoButton.setAttribute('aria-label', 'Play Video');
    }
  });

  // Handle video ended event (for non-looping videos)
  heroVideo.addEventListener('ended', function() {
    isPlaying = false;
    iconPause.style.display = 'none';
    iconPlay.style.display = 'block';
    videoButton.setAttribute('aria-label', 'Play Video');
  });

  // Smooth scroll for CTA button
  const ctaButton = document.querySelector('.hero-cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('CTA clicked: World Premiere on 19 November');
      // Add your navigation logic here
    });
  }

  // Handle clickable area
  const clickableArea = document.querySelector('.hero-clickable-area');
  if (clickableArea) {
    clickableArea.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Hero clickable area clicked');
      // Add your navigation logic here
    });
  }

  // Keyboard accessibility for video controls
  videoButton.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleVideo();
    }
  });

  // Pause video when tab is not visible (performance optimization)
  document.addEventListener('visibilitychange', function() {
    if (document.hidden && isPlaying) {
      heroVideo.pause();
    } else if (!document.hidden && isPlaying) {
      heroVideo.play();
    }
  });

  // Handle window resize for responsive adjustments
  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      // Add any resize-specific logic here
      console.log('Window resized');
    }, 250);
  });

  // Preload optimization
  heroVideo.addEventListener('loadeddata', function() {
    console.log('Hero video loaded successfully');
  });

  // Error handling for video
  heroVideo.addEventListener('error', function() {
    console.error('Error loading hero video');
    // Fallback: hide video controls if video fails to load
    if (videoButton) {
      videoButton.style.display = 'none';
    }
  });

  // Animation trigger on scroll (optional enhancement)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe hero elements for animation
  const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-cta-container');
  heroElements.forEach(function(element) {
    observer.observe(element);
  });

  // Log initialization
  console.log('Porsche Hero Section initialized successfully');
});

// Additional utility functions

// Check if user prefers reduced motion
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Apply reduced motion preferences
if (prefersReducedMotion()) {
  console.log('Reduced motion preference detected');
  document.body.classList.add('reduced-motion');
}

// Video quality adjustment based on connection (optional)
if ('connection' in navigator) {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (connection) {
    const effectiveType = connection.effectiveType;
    console.log('Connection type:', effectiveType);

    // Adjust video quality for slow connections
    if (effectiveType === 'slow-2g' || effectiveType === '2g') {
      console.log('Slow connection detected - consider loading lower quality video');
    }
  }
}
