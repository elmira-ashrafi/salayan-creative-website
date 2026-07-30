import { Cache, TextureLoader, VideoTexture } from 'three';
import { DRACOLoader, GLTFLoader } from 'three-stdlib';

// Enable caching for all loaders
Cache.enabled = true;

const dracoLoader = new DRACOLoader();
const gltfLoader = new GLTFLoader();
dracoLoader.setDecoderPath('/draco/');
gltfLoader.setDRACOLoader(dracoLoader);

/**
 * GLTF model loader configured with draco decoder
 */
export const modelLoader = gltfLoader;
export const textureLoader = new TextureLoader();

/**
 * Video texture loader for Three.js
 */
export const videoTextureLoader = {
  loadAsync: async (url) => {
    return new Promise((resolve, reject) => {
      // Validate video format
      const supportedFormats = ['.mp4', '.webm', '.ogg'];
      const hasValidExtension = supportedFormats.some(format => 
        url.toLowerCase().includes(format)
      );
      
      if (!hasValidExtension) {
        reject(new Error(`Unsupported video format: ${url}. Supported formats: ${supportedFormats.join(', ')}`));
        return;
      }
      
      const video = document.createElement('video');
      video.crossOrigin = 'anonymous';
      video.loop = true;
      video.muted = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'auto';
      
      const texture = new VideoTexture(video);
      texture.colorSpace = 'srgb';
      texture.flipY = false;
      
      // Store reference to video for potential user interaction
      texture.userData = { video };
      
      const handleLoad = () => {
        // Try to play the video
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.warn('Video autoplay failed, will retry on user interaction:', error);
            // Store the play promise for later retry
            texture.userData.playPromise = playPromise;
          });
        }
        
        resolve(texture);
      };
      
      const handleError = (error) => {
        console.error('Video loading failed:', error);
        reject(error);
      };
      
      const handleTimeout = () => {
        console.warn('Video loading timeout, rejecting promise');
        handleError(new Error('Video loading timeout'));
      };
      
      video.addEventListener('loadeddata', handleLoad, { once: true });
      video.addEventListener('canplay', handleLoad, { once: true });
      video.addEventListener('error', handleError, { once: true });
      
      // Set a timeout to prevent hanging
      const timeoutId = setTimeout(handleTimeout, 15000);
      
      // Clear timeout if video loads successfully
      const originalHandleLoad = handleLoad;
      const originalHandleError = handleError;
      
      const wrappedHandleLoad = () => {
        clearTimeout(timeoutId);
        originalHandleLoad();
      };
      
      const wrappedHandleError = (error) => {
        clearTimeout(timeoutId);
        originalHandleError(error);
      };
      
      video.removeEventListener('loadeddata', handleLoad);
      video.removeEventListener('canplay', handleLoad);
      video.removeEventListener('error', handleError);
      
      video.addEventListener('loadeddata', wrappedHandleLoad, { once: true });
      video.addEventListener('canplay', wrappedHandleLoad, { once: true });
      video.addEventListener('error', wrappedHandleError, { once: true });
      
      video.src = url;
      video.load();
    });
  },
  
  // Method to retry video playback on user interaction
  retryPlay: (texture) => {
    if (texture.userData && texture.userData.video) {
      const video = texture.userData.video;
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.warn('Video play retry failed:', error);
          });
        }
      }
    }
  }
};

/**
 * Clean up a scene's materials and geometry
 */
export const cleanScene = scene => {
  scene?.traverse(object => {
    if (!object.isMesh) return;

    object.geometry.dispose();

    if (object.material.isMaterial) {
      cleanMaterial(object.material);
    } else {
      for (const material of object.material) {
        cleanMaterial(material);
      }
    }
  });
};

/**
 * Clean up and dispose of a material
 */
export const cleanMaterial = material => {
  material.dispose();

  for (const key of Object.keys(material)) {
    const value = material[key];
    if (value && typeof value === 'object' && 'minFilter' in value) {
      value.dispose();

      // Close GLTF bitmap textures
      value.source?.data?.close?.();
    }
  }
};

/**
 * Clean up and dispose of a renderer
 */
export const cleanRenderer = renderer => {
  renderer.dispose();
  renderer = null;
};

/**
 * Clean up lights by removing them from their parent
 */
export const removeLights = lights => {
  for (const light of lights) {
    light.parent.remove(light);
  }
};

/**
 * Get child by name
 */
export const getChild = (name, object) => {
  let node;

  object.traverse(child => {
    if (child.name === name) {
      node = child;
    }
  });

  return node;
};
