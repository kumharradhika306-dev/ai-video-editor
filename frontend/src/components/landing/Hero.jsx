import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { uploadVideo, errMsg } from '../../api/client.js';
import { Badge, Dropzone, useToast } from '../ui';
import EditorPreview from './EditorPreview.jsx';

export default function Hero() {
  const nav = useNavigate();
  const toast = useToast();
  const [progress, setProgress] = useState(null);

  const handleFile = async (file) => {
    if (!file.type.startsWith('video/')) return toast.error('Please choose a video file.');
    setProgress(0);
    try {
      const { videoId, url } = await uploadVideo(file, setProgress);
      nav(`/editor/${videoId}`, { state: { url } });
    } catch (e) {
      toast.error(errMsg(e));
      setProgress(null);
    }
  };

  return (
    <section id="top" className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-2 lg:pt-24">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <Badge><Sparkles className="h-3.5 w-3.5" /> Free and open source · No watermark</Badge>
        <h1 className="font-display-tight mt-6 text-5xl font-extrabold leading-[1.05] sm:text-6xl xl:text-7xl">
          Edit videos at the speed of <span className="gradient-text">AI</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-400">
          Vevo writes your subtitles, removes backgrounds and turns scripts into narrated video, all in your browser with open-source AI.
        </p>
        <div id="upload" className="mt-10 max-w-xl scroll-mt-28">
          <Dropzone onFile={handleFile} progress={progress} />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 40, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>
        <EditorPreview />
      </motion.div>
    </section>
  );
}
