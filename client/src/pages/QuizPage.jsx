import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Gamepad2, ListChecks, PencilLine, ShieldQuestion, ArrowRight, RotateCcw, CheckCircle2, XCircle, Trophy, Lightbulb, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Button, Card, ErrorState, IconBubble, Input, PageBanner, SectionTitle, Spinner } from '../components/ui/ui';
import { ArtImage, LampBooks } from '../components/common/Illustrations';

const MODES = [
  { id: 'all', label: 'Campuran', desc: 'Semua jenis soal secara bergantian', icon: Gamepad2 },
  { id: 'tebak-arti', label: 'Tebak Arti (Pilihan Ganda)', desc: 'Pilih arti dari kata daerah', icon: ListChecks },
  { id: 'tebak-kata', label: 'Tebak Kata', desc: 'Pilih kata daerah dari artinya', icon: ShieldQuestion },
  { id: 'benar-salah', label: 'Benar / Salah', desc: 'Nilai ketepatan pasangan kata & arti', icon: CheckCircle2 },
  { id: 'isi-kosong', label: 'Isi Kosong', desc: 'Lengkapi kalimat dengan mengetik kata', icon: PencilLine }
];
const COUNTS = [5, 10, 15];

export default function QuizPage() {
  const { navigate, showToast } = useApp();
  const [stage, setStage] = useState('setup'); // setup | playing | result
  const [mode, setMode] = useState('all');
  const [count, setCount] = useState(10);

  const [session, setSession] = useState(null);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState(null); // hasil penilaian server untuk soal aktif
  const [typed, setTyped] = useState('');
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const start = async () => {
    setBusy(true); setError('');
    try {
      const res = await api.getQuiz(mode, count);
      setSession(res); setIndex(0); setScore(0); setFeedback(null); setTyped(''); setResult(null);
      setStage('playing');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  const q = session?.questions?.[index];

  useEffect(() => { if (stage === 'playing' && q?.type === 'isi-kosong' && !feedback) inputRef.current?.focus(); }, [index, stage, q, feedback]);

  const submit = async (answer) => {
    if (feedback || busy || !answer?.trim()) return;
    setBusy(true);
    try {
      const res = await api.answerQuiz(session.session_id, q.id, answer);
      setFeedback({ ...res, chosen: answer });
      setScore(res.score);
    } catch (err) { showToast(err.message, 'error'); } finally { setBusy(false); }
  };

  const next = async () => {
    if (index + 1 < session.total_questions) {
      setIndex(index + 1); setFeedback(null); setTyped('');
      return;
    }
    setBusy(true);
    try {
      const res = await api.getQuizResult(session.session_id);
      setResult(res); setStage('result');
      if (res.percentage >= 70) confetti({ particleCount: 110, spread: 70, origin: { y: 0.65 }, colors: ['#05613F', '#D64545', '#E0A93A', '#DCEBE4'] });
    } catch (err) { showToast(err.message, 'error'); } finally { setBusy(false); }
  };

  const reset = () => { setStage('setup'); setSession(null); setResult(null); setFeedback(null); };

  const shell = (children) => (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-16">{children}</div>
  );

  /* ---------- SETUP ---------- */
  if (stage === 'setup') return (
    <div className="w-full px-4 sm:px-8 pt-5 pb-14">
      <PageBanner
        className="md:min-h-[340px]"
        crumbs={[{ label: 'Beranda', onClick: () => navigate('home') }, { label: 'Kuis' }]}
        title="Kuis Interaktif"
        description="Uji pengetahuanmu tentang bahasa daerah Indonesia!"
        action={<Button size="lg" onClick={start} loading={busy}>Mulai Kuis <ArrowRight className="w-4 h-4" /></Button>}
        art={
          <ArtImage name="banner-kuis" alt="Bohlam dan otak dikelilingi buku, topi wisuda, dan alat belajar" className="h-full w-auto max-w-full object-contain object-right p-4 md:pr-10">
            <LampBooks className="h-[95%] w-auto mr-6 md:mr-16 mt-2" />
          </ArtImage>
        }
      />
      <section className="pt-10">
        <SectionTitle title="Mode Kuis" subtitle="Pilih jenis soal yang ingin kamu coba." />
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4" role="radiogroup" aria-label="Mode kuis">
          {MODES.map((m) => (
            <button key={m.id} role="radio" aria-checked={mode === m.id} onClick={() => setMode(m.id)}
              className={`flex flex-col items-center text-center gap-2 px-3 py-5 rounded-2xl transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${mode === m.id ? 'bg-secondary border-2 border-primary shadow-card' : 'bg-white border-2 border-transparent shadow-soft hover:shadow-card'}`}>
              <IconBubble icon={m.icon} size="md" tone={mode === m.id ? 'white' : 'mint'} />
              <span className="text-sm font-bold text-charcoal">{m.label}</span>
              <span className="text-xs text-charcoal-muted leading-snug">{m.desc}</span>
            </button>
          ))}
        </div>

        <h2 className="text-base font-bold text-charcoal mt-8 mb-3">Jumlah soal</h2>
        <div className="flex gap-2 max-w-sm">
          {COUNTS.map((c) => (
            <button key={c} onClick={() => setCount(c)} aria-pressed={count === c} className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-colors ${count === c ? 'bg-primary text-white shadow-soft' : 'bg-white shadow-soft text-charcoal hover:text-primary'}`}>{c} soal</button>
          ))}
        </div>
        {error && <div className="mt-5 max-w-xl"><ErrorState message={error} /></div>}
        <Button size="lg" className="mt-7" onClick={start} loading={busy}>Mulai Kuis <ArrowRight className="w-5 h-5" /></Button>
        <p className="text-xs text-charcoal-light mt-4">Soal disusun dari kosakata terverifikasi. Jawabanmu dinilai oleh server.</p>
      </section>
    </div>
  );

  /* ---------- HASIL ---------- */
  if (stage === 'result' && result) {
    const pct = result.percentage;
    const msg = pct >= 90 ? 'Luar biasa! Kamu penutur andal.' : pct >= 70 ? 'Bagus sekali! Terus berlatih.' : pct >= 40 ? 'Lumayan! Ayo pelajari lagi.' : 'Jangan menyerah — coba lagi, ya!';
    return shell(
      <>
        <Card className="text-center">
          <div className="w-20 h-20 rounded-full bg-[#F5E5C4] text-gold-dark flex items-center justify-center mx-auto mb-3"><Trophy className="w-10 h-10" /></div>
          <h1 className="text-3xl font-bold text-primary">Kuis Selesai!</h1>
          <p className="text-charcoal-muted mb-5">{msg}</p>
          <div className="inline-flex items-end gap-1 mb-2"><span className="text-6xl font-bold text-primary">{result.score}</span><span className="text-2xl text-charcoal-light pb-1.5">/ {result.total}</span></div>
          <div className="max-w-xs mx-auto h-3 rounded-full bg-secondary overflow-hidden mb-1"><div className="h-full bg-primary transition-all duration-700" style={{ width: `${pct}%` }} /></div>
          <p className="text-sm font-semibold text-charcoal-muted mb-6">{pct}% benar</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button icon={RotateCcw} onClick={start} loading={busy}>Ulangi Kuis</Button>
            <Button variant="outline" onClick={reset}>Ganti Mode</Button>
            <Button variant="ghost" icon={Home} onClick={() => navigate('home')}>Beranda</Button>
          </div>
        </Card>

        <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Pembahasan Jawaban</h2>
        <div className="space-y-3">
          {result.results.map((r) => {
            const qu = session.questions.find((x) => x.id === r.question_id);
            return (
              <Card key={r.question_id} className={`!p-4 border-l-4 ${r.correct ? 'border-l-emerald-500' : 'border-l-rose-500'}`}>
                <div className="flex items-start gap-3">
                  {r.correct ? <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />}
                  <div className="min-w-0 text-sm">
                    <p className="font-semibold text-charcoal">{r.question_id}. {qu?.target_word || qu?.target_meaning || qu?.sentence}</p>
                    {!r.correct && <p className="text-rose-700 mt-0.5">Jawabanmu: {r.answer ?? 'belum dijawab'}</p>}
                    <p className="text-emerald-800">Jawaban benar: <strong>{r.correct_answer}</strong></p>
                    <p className="text-charcoal-muted mt-1">{r.explanation}</p>
                    {r.example_local && <p className="text-xs text-charcoal-light italic mt-1">Contoh: “{r.example_local}” — {r.example_indonesian}</p>}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </>
    );
  }

  /* ---------- BERMAIN ---------- */
  if (!q) return shell(<Spinner />);
  const total = session.total_questions;
  const progress = ((index + (feedback ? 1 : 0)) / total) * 100;

  return shell(
    <>
      <div className="mb-5">
        <div className="flex items-center justify-between text-sm font-semibold mb-2">
          <span className="text-primary">Soal {index + 1} <span className="text-charcoal-light font-medium">dari {total}</span></span>
          <span className="text-accent">Skor: {score}</span>
        </div>
        <div className="h-2.5 rounded-full bg-secondary overflow-hidden" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <Card key={q.id} className="anim-reveal-right">
        <span className="text-[11px] font-bold text-accent">{q.title}</span>
        <p className="text-sm text-charcoal-muted mt-1 mb-4">{q.prompt}</p>

        {(q.target_word || q.target_meaning) && (
          <div className="bg-secondary/40 border border-secondary rounded-xl py-6 px-4 text-center mb-5">
            <p className="text-3xl sm:text-4xl font-bold text-primary break-words">{q.target_word || q.target_meaning}</p>
            {q.pronunciation && <p className="italic text-sm text-charcoal-light mt-1">/{q.pronunciation.replace(/[[\]]/g, '')}/</p>}
            {q.type === 'benar-salah' && <p className="mt-3 text-lg text-charcoal">berarti <strong className="text-accent">“{q.displayed_meaning}”</strong>?</p>}
          </div>
        )}

        {q.type === 'isi-kosong' ? (
          <div>
            <p className="text-xl text-charcoal text-center leading-relaxed bg-secondary/40 rounded-xl py-5 px-4 mb-3">{q.sentence}</p>
            <p className="text-xs text-charcoal-muted text-center mb-4 flex items-center justify-center gap-1"><Lightbulb className="w-3.5 h-3.5 text-gold-dark" />Petunjuk arti kata: <strong>{q.hint}</strong></p>
            <form onSubmit={(e) => { e.preventDefault(); submit(typed); }} className="flex gap-2">
              <Input ref={inputRef} value={typed} onChange={(e) => setTyped(e.target.value)} disabled={!!feedback} placeholder="Ketik kata yang hilang…" aria-label="Jawaban" autoComplete="off" />
              <Button type="submit" disabled={!typed.trim() || !!feedback} loading={busy}>Periksa</Button>
            </form>
          </div>
        ) : (
          <div className={`stagger grid gap-2.5 ${q.type === 'benar-salah' ? 'grid-cols-2' : ''}`}>
            {q.options.map((opt) => {
              let cls = 'bg-white border-line hover:border-primary hover:bg-secondary/30';
              if (feedback) {
                if (opt === feedback.correct_answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                else if (opt === feedback.chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                else cls = 'bg-white border-line opacity-60';
              }
              return (
                <button key={opt} disabled={!!feedback || busy} onClick={() => submit(opt)}
                  className={`flex items-center justify-between gap-3 text-left px-4 py-3.5 rounded-xl border-2 text-sm font-medium transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${q.type === 'benar-salah' ? 'justify-center text-base font-bold' : ''} ${cls}`}>
                  <span>{opt}</span>
                  {feedback && opt === feedback.correct_answer && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
                  {feedback && opt === feedback.chosen && opt !== feedback.correct_answer && <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        {feedback && (
          <div className={`mt-5 rounded-xl p-4 border anim-feedback ${feedback.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`} role="status">
            <p className={`font-bold flex items-center gap-2 ${feedback.correct ? 'text-emerald-800' : 'text-rose-800'}`}>
              {feedback.correct ? <><CheckCircle2 className="w-5 h-5" />Benar!</> : <><XCircle className="w-5 h-5" />Kurang tepat</>}
            </p>
            <p className="text-sm text-charcoal mt-1">{feedback.explanation}</p>
            {feedback.example_local && <p className="text-xs text-charcoal-muted italic mt-1.5">“{feedback.example_local}” — {feedback.example_indonesian}</p>}
            <Button className="mt-4" onClick={next} loading={busy}>{index + 1 < total ? 'Soal berikutnya' : 'Lihat hasil'} <ArrowRight className="w-4 h-4" /></Button>
          </div>
        )}
      </Card>
    </>
  );
}
