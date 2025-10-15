import { useState, useEffect } from 'react';
import { Image } from 'react-native';

export const useImagePreloader = (
  imageModules: number[],
  enabled: boolean = true,
) => {
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!enabled || !imageModules.length) {
      setImagesLoaded(true);
      return;
    }

    const loadImages = async () => {
      try {
        setLoading(true);

        const imagePromises = imageModules.map(module => {
          const source = Image.resolveAssetSource(module);

          return Image.prefetch(source.uri);
        });

        await Promise.all(imagePromises);
        setImagesLoaded(true);
      } catch (error) {
        console.log('Image preloading error:', error);
        setImagesLoaded(true);
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, [imageModules, enabled]);

  return { imagesLoaded, loading };
};

export const useSingleImagePreloader = (
  imageModule: number,
  enabled: boolean = true,
) => {
  return useImagePreloader([imageModule], enabled);
};
