import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Bot,
  Video,
  Play,
  ArrowRight,
  Terminal,
  BrainCircuit,
  Eye,
  ScanSearch,
  Fingerprint,
  Layers,
  Languages,
  BookOpen
} from 'lucide-react';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { FeatureCard } from './components/FeatureCard';
import { CodeBlock } from './components/CodeBlock';
import { TimelineStudio } from './components/TimelineStudio';

function App() {
  const { t, i18n } = useTranslation();
  const [showVideoModal, setShowVideoModal] = React.useState(false);
  const [showManualModal, setShowManualModal] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.5;
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'zh' : 'en';
    i18n.changeLanguage(newLang);
  };
  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30">

      {/* Background Ambience */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-40 mix-blend-screen animate-pulse-slow"></div>
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none opacity-30"></div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/visual-replay-tester.png" className="h-10 w-auto rounded-lg bg-white p-1.5" alt="Visual Replay Tester" />
            <span className="font-bold text-lg tracking-tight">{t('title')}</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#vision" className="hover:text-white transition-colors">{t('nav.vision')}</a>
            <a href="#studio" className="hover:text-white transition-colors">{t('nav.studio')}</a>
            <a href="#roadmap" className="hover:text-white transition-colors">{t('nav.roadmap')}</a>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5"
            >
              <Languages className="w-4 h-4" />
              <span className="text-xs">{i18n.language === 'en' ? '中文' : 'EN'}</span>
            </button>
            <a href="mailto:yzw@imcoders.net" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5">
              <span>{t('footer.contact')}</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-accent mb-8 animate-float">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            {t('hero.badge')}
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 mb-2">
              {t('hero.title_1')}
            </span>
            <span className="gradient-text">{t('hero.title_2')}</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            {t('hero.description')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:to-blue-500 text-white font-semibold shadow-lg shadow-blue-500/25 transition-all transform hover:scale-105 flex items-center gap-2 group relative">
              <Terminal className="w-5 h-5" />
              <span>{t('hero.cta_install')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {t('hero.coming_soon')}
              </div>
            </button>
            <button
              onClick={() => setShowVideoModal(true)}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{t('hero.cta_demo')}</span>
            </button>
            <button
              onClick={() => setShowManualModal(true)}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <BookOpen className="w-5 h-5" />
              <span>{t('hero.cta_manual')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* The Studio Visualization (Video File Style) */}
      <section id="studio" className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('studio.title')}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {t('studio.description')}
            </p>
          </div>
          <TimelineStudio />

          <div className="max-w-4xl mx-auto mt-16 p-4 rounded-xl bg-white/5 border border-white/10 shadow-2xl backdrop-blur-sm">
            <div className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
              <Video className="w-4 h-4 text-primary" />
              <span>{t('studio.demo_label')}</span>
            </div>
            <div className="rounded-lg overflow-hidden border border-white/5">
              <video
                ref={videoRef}
                src="/mcpdemo.mp4"
                controls
                className="w-full"
                poster="/api/placeholder/800/450" // Optional placeholder if needed, but not strictly required
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophies (Features) */}
      <section id="vision" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={Video}
              title={t('features.embedded_recording.title')}
              gradient="from-blue-500 to-cyan-500"
              items={t('features.embedded_recording.items', { returnObjects: true }) as string[]}
            />
            <FeatureCard
              icon={Eye}
              title={t('features.visual_agent.title')}
              gradient="from-purple-500 to-pink-500"
              items={t('features.visual_agent.items', { returnObjects: true }) as string[]}
            />
            <FeatureCard
              icon={Terminal}
              title={t('features.custom_mcp.title')}
              gradient="from-amber-500 to-orange-500"
              items={t('features.custom_mcp.items', { returnObjects: true }) as string[]}
            />
            <FeatureCard
              icon={Bot}
              title={t('features.playwright_mcp.title')}
              gradient="from-emerald-500 to-teal-500"
              items={t('features.playwright_mcp.items', { returnObjects: true }) as string[]}
            />
          </div>
        </div>
      </section>

      {/* Tech Stack & Architecture */}
      <section id="architecture" className="py-20 px-6 bg-white/2 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          {/* Description Section */}
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-6 text-center">{t('architecture.title')}</h2>
            <p className="text-gray-400 mb-8 leading-relaxed text-center text-lg">
              {t('architecture.description')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{t('architecture.visual_input.title')}</h4>
                  <p className="text-sm text-gray-400">{t('architecture.visual_input.description')}</p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                  <BrainCircuit className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{t('architecture.multimodal_inference.title')}</h4>
                  <p className="text-sm text-gray-400">{t('architecture.multimodal_inference.description')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Architecture Diagram */}
          <div className="w-full flex justify-center">
            <ArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* MVP Roadmap */}
      <section id="roadmap" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">{t('roadmap.title')}</h2>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">

            {/* Phase 1 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-[#0b0f19] group-[.is-active]:bg-blue-500 group-[.is-active]:border-blue-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10">
                <span className="text-white font-bold text-sm">01</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl border border-white/10 bg-[#131620]">
                <h3 className="text-lg font-bold text-white mb-2">{t('roadmap.phase1.title')}</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  {(t('roadmap.phase1.items', { returnObjects: true }) as string[]).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-[#0b0f19] group-[.is-active]:bg-blue-500 group-[.is-active]:border-blue-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10">
                <span className="text-white font-bold text-sm">02</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl border border-white/10 bg-[#131620]">
                <h3 className="text-lg font-bold text-white mb-2">{t('roadmap.phase2.title')}</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  {(t('roadmap.phase2.items', { returnObjects: true }) as string[]).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-[#0b0f19] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="text-gray-400 font-bold text-sm">03</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl border border-white/10 bg-[#131620] opacity-60">
                <h3 className="text-lg font-bold text-white mb-2">{t('roadmap.phase3.title')}</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  {(t('roadmap.phase3.items', { returnObjects: true }) as string[]).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#080a11]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="mb-4 md:mb-0">
            <p>{t('footer.copyright')}</p>
            <p className="mt-2 text-xs">
              <a href="mailto:yzw@imcoders.net" className="hover:text-white transition-colors flex items-center gap-1">
                yzw@imcoders.net
              </a>
            </p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">{t('footer.documentation')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.api')}</a>
            <a href="mailto:yzw@imcoders.net" className="hover:text-white transition-colors">{t('footer.contact')}</a>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      {
        showVideoModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => setShowVideoModal(false)}
          >
            <div
              className="relative w-full max-w-5xl mx-4 bg-[#0b0f19] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowVideoModal(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                ✕
              </button>
              <video
                className="w-full"
                controls
                autoPlay
                src="/replay.mp4"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )
      }

      {/* Manual Modal */}
      {
        showManualModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => setShowManualModal(false)}
          >
            <div
              className="relative w-full max-w-4xl max-h-[90vh] mx-4 bg-[#0b0f19] rounded-2xl border border-white/10 shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div>
                  <h3 className="text-xl font-bold text-white">{t('manual.title')}</h3>
                  <p className="text-sm text-gray-400 mt-1">{t('manual.description')}</p>
                </div>
                <button
                  onClick={() => setShowManualModal(false)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                <div className="bg-white/5 rounded-xl p-2 border border-white/10">
                  <img
                    src="/userdoc/step1.png"
                    alt="Step 1"
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="p-3 text-center text-sm text-gray-400 font-medium">Step 1</div>
                </div>

                <div className="bg-white/5 rounded-xl p-2 border border-white/10">
                  <img
                    src="/userdoc/step2.png"
                    alt="Step 2"
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="p-3 text-center text-sm text-gray-400 font-medium">Step 2</div>
                </div>
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
}

export default App;