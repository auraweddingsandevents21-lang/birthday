import { useEffect, useState } from 'react';
import { ALBUM_PAGES, AlbumSection } from './components/AlbumSection';
import { CakeSection } from './components/CakeSection';
import { FinaleSection } from './components/FinaleSection';
import { HeroSection } from './components/HeroSection';
import { LetterSection } from './components/LetterSection';
import { LockScreen } from './components/LockScreen';
import { MusicPlayerSection } from './components/MusicPlayerSection';
import { POLAROID_MEMORIES, PolaroidStackSection } from './components/PolaroidStackSection';
import { StickyNotesSection } from './components/StickyNotesSection';
import {
  fileToCompressedDataUrl,
  loadPhotosAsync,
  PhotoStore,
  savePhotosAsync,
} from './types';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [photos, setPhotos] = useState<PhotoStore>({
    polaroids: {},
    album: {},
    polaroidCaptions: {},
    albumCaptions: {},
  });

  // Load saved photos from IndexedDB (supports 40+ photos cleanly)
  useEffect(() => {
    let active = true;
    loadPhotosAsync().then((loaded) => {
      if (active) setPhotos(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  // Lock body scrolling while lock screen is active
  useEffect(() => {
    if (!unlocked) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [unlocked]);

  // Track scroll progress bar
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const updateAndSave = (updater: (prev: PhotoStore) => PhotoStore) => {
    setPhotos((prev) => {
      const next = updater(prev);
      void savePhotosAsync(next);
      return next;
    });
  };

  // Insert 1 or up to 20 photos sequentially starting at the tapped slot
  const handleInsertPhotos = async (
    section: 'polaroids' | 'album',
    startId: string,
    fileList: FileList
  ) => {
    const ids = (section === 'polaroids' ? POLAROID_MEMORIES : ALBUM_PAGES).map((item) => item.id);
    const startIdx = Math.max(0, ids.indexOf(startId));
    const files = Array.from(fileList).slice(0, ids.length);
    const updates: Record<string, string> = {};

    for (let i = 0; i < files.length; i++) {
      const targetId = ids[(startIdx + i) % ids.length];
      try {
        updates[targetId] = await fileToCompressedDataUrl(files[i]);
      } catch {
        // Skip unreadable files
      }
    }

    if (Object.keys(updates).length === 0) return;
    updateAndSave((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...updates },
    }));
  };

  const handleRemovePhoto = (section: 'polaroids' | 'album', id: string) => {
    updateAndSave((prev) => {
      const nextMap = { ...prev[section] };
      delete nextMap[id];
      return { ...prev, [section]: nextMap };
    });
  };

  const handleUploadLockPhoto = async (file: File) => {
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      updateAndSave((prev) => ({ ...prev, lockPhoto: dataUrl }));
    } catch {
      // Ignore unreadable file
    }
  };

  const handleRemoveLockPhoto = () => {
    updateAndSave((prev) => ({ ...prev, lockPhoto: undefined }));
  };

  const handleUnlock = () => {
    setUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setConfettiTrigger((c) => c + 1);
  };

  const handleLockAgain = () => {
    setUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const featuredPhoto = photos.lockPhoto || photos.polaroids.p1 || photos.album.a1;

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        id="scroll-progress"
        className={`transition-opacity duration-500 ${
          unlocked ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          id="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 1. Full-screen Crimson PIN Lock Screen */}
      <LockScreen
        unlocked={unlocked}
        onUnlock={handleUnlock}
        lockPhoto={featuredPhoto}
        onUploadLockPhoto={(file) => void handleUploadLockPhoto(file)}
        onRemoveLockPhoto={photos.lockPhoto ? handleRemoveLockPhoto : undefined}
      />

      {/* Centered Mobile-First App Shell */}
      <main id="app-shell">
        <HeroSection confettiTrigger={confettiTrigger} />
        <CakeSection onWishMade={() => setConfettiTrigger((c) => c + 1)} />
        <PolaroidStackSection
          photos={photos.polaroids}
          captions={photos.polaroidCaptions}
          onUploadFiles={(startId, files) => void handleInsertPhotos('polaroids', startId, files)}
          onRemovePhoto={(id) => handleRemovePhoto('polaroids', id)}
        />
        <MusicPlayerSection centerPhoto={featuredPhoto} />
        <AlbumSection
          photos={photos.album}
          captions={photos.albumCaptions}
          onUploadFiles={(startId, files) => void handleInsertPhotos('album', startId, files)}
          onRemovePhoto={(id) => handleRemovePhoto('album', id)}
        />
        <LetterSection />
        <StickyNotesSection />
        <FinaleSection onLockAgain={handleLockAgain} />
      </main>
    </>
  );
}
