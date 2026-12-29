import { useNavigate, Link } from 'react-router-dom';
import UploadBox from '../components/UploadBox.jsx';

const FEATURES = [
  { icon: '💬', title: 'AI subtitles', text: 'Whisper transcribes your video with accurate timestamps. Edit every line.' },
  { icon: '✂️', title: 'Background removal', text: 'Remove or replace the background of any clip, no green screen.' },
  { icon: '🎙️', title: 'Script to video', text: 'Turn text into narrated video with natural AI voices.' },
  { icon: '🎨', title: 'Style and export', text: 'Pick fonts, colors and position, then burn subtitles into an MP4.' },
];

export default function Home() {
  const nav = useNavigate();
  return (
    <div className="space-y-16">
      <section className="mx-auto max-w-3xl pt-8 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
          Edit videos at the speed of{' '}
          <span className="bg-linear-to-r from-brand-400 to-accent bg-clip-text text-transparent">AI</span>
        </h1>
        <p className="mt-4 text-lg text-slate-400">
          Vevo adds subtitles, removes backgrounds and turns scripts into video. Free and open source.
        </p>
      </section>

      <section className="mx-auto max-w-2xl space-y-3">
        <UploadBox onUploaded={({ videoId, url }) => nav(`/editor/${videoId}`, { state: { url } })} />
        <p className="text-center text-sm text-slate-500">
          or <Link to="/script-to-video" className="text-brand-400 hover:underline">create a video from a script</Link>
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div key={f.title} className="card">
            <div className="text-2xl">{f.icon}</div>
            <h3 className="mt-3 font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}