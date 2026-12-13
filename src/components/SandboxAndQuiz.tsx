import { useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Award,
  Bold,
  CheckCircle2,
  FileText,
  Highlighter,
  Italic,
  List,
  RotateCcw,
  Type,
  Underline,
  Undo2,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/googleDocsContent';

interface SandboxAndQuizProps {
  quizBestScore: number | null;
  onSaveQuizScore: (score: number) => void;
  missionsDoneCount: number;
  onUpdateMissionsCount: (count: number) => void;
}

interface DocBlockState {
  docTitle: string;
  headingText: string;
  headingBold: boolean;
  headingAlign: 'left' | 'center' | 'right';
  bodyText: string;
  bodyItalic: boolean;
  bodyUnderline: boolean;
  bodyColor: 'default' | 'blue' | 'emerald';
  bodyHighlight: boolean;
  bodyFontSize: 'normal' | 'large';
  listAsBullets: boolean;
  listItems: string[];
}

const INITIAL_DOC: DocBlockState = {
  docTitle: 'Document sans titre',
  headingText: 'Mon exposé sur le système solaire',
  headingBold: false,
  headingAlign: 'left',
  bodyText:
    'Le système solaire compte huit planètes qui tournent autour du Soleil. La Terre est la troisième planète.',
  bodyItalic: false,
  bodyUnderline: false,
  bodyColor: 'default',
  bodyHighlight: false,
  bodyFontSize: 'normal',
  listAsBullets: false,
  listItems: ['Mercure', 'Vénus', 'Terre', 'Mars'],
};

export function SandboxAndQuiz({
  quizBestScore,
  onSaveQuizScore,
  onUpdateMissionsCount,
}: SandboxAndQuizProps) {
  const [subTab, setSubTab] = useState<'sandbox' | 'quiz'>('sandbox');

  // Sandbox State with Undo History
  const [doc, setDoc] = useState<DocBlockState>(INITIAL_DOC);
  const [history, setHistory] = useState<DocBlockState[]>([]);
  const [activeBlock, setActiveBlock] = useState<'heading' | 'body' | 'list'>('heading');
  const [showWordCount, setShowWordCount] = useState(false);

  const updateDoc = (updater: (prev: DocBlockState) => DocBlockState) => {
    setHistory((h) => [...h.slice(-15), doc]);
    const next = updater(doc);
    setDoc(next);

    const m1 = next.docTitle.trim() !== '' && next.docTitle !== 'Document sans titre';
    const m2 = next.headingBold && next.headingAlign === 'center';
    const m3 =
      next.bodyColor !== 'default' ||
      next.bodyHighlight ||
      next.bodyItalic ||
      next.bodyUnderline;
    const m4 = next.listAsBullets;
    const count = [m1, m2, m3, m4].filter(Boolean).length;
    onUpdateMissionsCount(count);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setDoc(previous);
  };

  const handleResetDoc = () => {
    setHistory([]);
    setDoc(INITIAL_DOC);
    onUpdateMissionsCount(0);
  };

  const mission1Done =
    doc.docTitle.trim().length > 0 && doc.docTitle.trim() !== 'Document sans titre';
  const mission2Done = doc.headingBold && doc.headingAlign === 'center';
  const mission3Done =
    doc.bodyColor !== 'default' ||
    doc.bodyHighlight ||
    doc.bodyItalic ||
    doc.bodyUnderline;
  const mission4Done = doc.listAsBullets;

  const completedMissions = [
    mission1Done,
    mission2Done,
    mission3Done,
    mission4Done,
  ].filter(Boolean).length;

  const allText = `${doc.headingText} ${doc.bodyText} ${doc.listItems.join(' ')}`.trim();
  const wordCount = allText ? allText.split(/\s+/).length : 0;

  // Quiz State
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [quizFinished, setQuizFinished] = useState(false);
  const [studentName, setStudentName] = useState('');

  const currentQuestion = QUIZ_QUESTIONS[currentQIndex];
  const isAnswered = selectedChoice !== null;
  const isCorrect = selectedChoice === currentQuestion.correctIndex;

  const handlePickChoice = (index: number) => {
    if (isAnswered) return;
    setSelectedChoice(index);
    setAnswers((prev) => {
      const next = [...prev];
      next[currentQIndex] = index;
      return next;
    });
  };

  const handleNextQuestion = () => {
    if (currentQIndex < QUIZ_QUESTIONS.length - 1) {
      const nextIdx = currentQIndex + 1;
      setCurrentQIndex(nextIdx);
      setSelectedChoice(answers[nextIdx]);
    } else {
      const finalScore = answers.reduce<number>((acc, ans, idx) => {
        return acc + (ans === QUIZ_QUESTIONS[idx].correctIndex ? 1 : 0);
      }, 0);
      onSaveQuizScore(finalScore);
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQIndex(0);
    setSelectedChoice(null);
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setQuizFinished(false);
  };

  const finalScore = answers.reduce<number>((acc, ans, idx) => {
    return acc + (ans === QUIZ_QUESTIONS[idx].correctIndex ? 1 : 0);
  }, 0);

  return (
    <section aria-labelledby="practice-title" className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <h2
            id="practice-title"
            className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance"
          >
            Atelier d’écriture et Quiz
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Entraîne-toi sur la mini-feuille, puis passe le quiz de 10 questions.
          </p>
        </div>

        {/* Sub-tab Switcher */}
        <div
          role="tablist"
          aria-label="Choisir entre l'atelier et le quiz"
          className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shrink-0 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'sandbox'}
            onClick={() => setSubTab('sandbox')}
            className={`px-3.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              subTab === 'sandbox'
                ? 'bg-[#1A73E8] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Bac à sable
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'quiz'}
            onClick={() => setSubTab('quiz')}
            className={`px-3.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              subTab === 'quiz'
                ? 'bg-[#1A73E8] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Grand Quiz ({QUIZ_QUESTIONS.length})
          </button>
        </div>
      </div>

      {subTab === 'sandbox' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Mini Google Docs Simulator */}
          <div className="lg:col-span-8 bg-[#EDF2FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 md:p-4 space-y-3">
            {/* Fake Docs Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <div className="w-8 h-8 rounded-lg bg-[#1A73E8] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <label htmlFor="mini-doc-title" className="sr-only">
                  Nom du document
                </label>
                <input
                  id="mini-doc-title"
                  type="text"
                  value={doc.docTitle}
                  onChange={(e) =>
                    updateDoc((prev) => ({ ...prev, docTitle: e.target.value }))
                  }
                  placeholder="Nomme ton document..."
                  className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:border-[#1A73E8] focus:outline-none rounded-lg px-3 py-1.5 text-sm font-medium text-slate-900 dark:text-slate-100 w-full max-w-xs"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowWordCount((v) => !v)}
                  className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap tabular-nums"
                >
                  Outils : {wordCount} mots
                </button>
                <button
                  type="button"
                  onClick={handleResetDoc}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Réinitialiser
                </button>
              </div>
            </div>

            {showWordCount && (
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-xs text-slate-700 dark:text-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong>Nombre de mots</strong> :{' '}
                  <span className="font-mono font-semibold text-[#1A73E8] dark:text-blue-400 tabular-nums">
                    {wordCount} mots
                  </span>{' '}
                  ·{' '}
                  <span className="font-mono tabular-nums">
                    {allText.length} caractères
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowWordCount(false)}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer font-medium"
                >
                  Fermer
                </button>
              </div>
            )}

            {/* Mini Formatting Toolbar */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-3 py-1 flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={handleUndo}
                disabled={history.length === 0}
                title="Annuler (Ctrl+Z)"
                aria-label="Annuler"
                className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Undo2 className="w-4 h-4" />
              </button>

              <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({ ...prev, headingBold: !prev.headingBold }))
                }
                title="Mettre le titre en Gras (B)"
                aria-label="Gras sur le titre"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  doc.headingBold
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Bold className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({ ...prev, bodyItalic: !prev.bodyItalic }))
                }
                title="Mettre le texte en Italique (I)"
                aria-label="Italique sur le paragraphe"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  doc.bodyItalic
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Italic className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({
                    ...prev,
                    bodyUnderline: !prev.bodyUnderline,
                  }))
                }
                title="Souligner le paragraphe (U)"
                aria-label="Souligner le paragraphe"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  doc.bodyUnderline
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Underline className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({
                    ...prev,
                    bodyFontSize:
                      prev.bodyFontSize === 'normal' ? 'large' : 'normal',
                  }))
                }
                title="Changer la taille du texte"
                aria-label="Changer la taille du texte"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  doc.bodyFontSize === 'large'
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Type className="w-3.5 h-3.5" />
                <span className="tabular-nums">
                  {doc.bodyFontSize === 'large' ? '14' : '11'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({
                    ...prev,
                    bodyColor:
                      prev.bodyColor === 'default'
                        ? 'blue'
                        : prev.bodyColor === 'blue'
                        ? 'emerald'
                        : 'default',
                  }))
                }
                title="Couleur du texte (A)"
                aria-label="Changer la couleur du texte"
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  doc.bodyColor === 'blue'
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : doc.bodyColor === 'emerald'
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                A
              </button>

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({
                    ...prev,
                    bodyHighlight: !prev.bodyHighlight,
                  }))
                }
                title="Surligner en jaune"
                aria-label="Surligner en jaune"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  doc.bodyHighlight
                    ? 'bg-yellow-200 text-slate-900'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Highlighter className="w-4 h-4" />
              </button>

              <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({ ...prev, headingAlign: 'left' }))
                }
                title="Aligner le titre à gauche"
                aria-label="Aligner à gauche"
                className={`p-2 rounded-lg cursor-pointer ${
                  doc.headingAlign === 'left'
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <AlignLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({ ...prev, headingAlign: 'center' }))
                }
                title="Centrer le titre"
                aria-label="Centrer"
                className={`p-2 rounded-lg cursor-pointer ${
                  doc.headingAlign === 'center'
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <AlignCenter className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({ ...prev, headingAlign: 'right' }))
                }
                title="Aligner le titre à droite"
                aria-label="Aligner à droite"
                className={`p-2 rounded-lg cursor-pointer ${
                  doc.headingAlign === 'right'
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <AlignRight className="w-4 h-4" />
              </button>

              <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />

              <button
                type="button"
                onClick={() =>
                  updateDoc((prev) => ({
                    ...prev,
                    listAsBullets: !prev.listAsBullets,
                  }))
                }
                title="Liste à puces"
                aria-label="Liste à puces"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  doc.listAsBullets
                    ? 'bg-blue-100 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <List className="w-4 h-4" />
                <span>Puces</span>
              </button>
            </div>

            {/* White Paper Sheet (authentic white page) */}
            <div className="bg-white border border-slate-200 dark:border-slate-700 rounded-xl shadow-xs p-5 md:p-8 min-h-[300px] space-y-4 text-slate-900">
              <div
                onClick={() => setActiveBlock('heading')}
                className={`rounded-lg p-1.5 -mx-1.5 transition-colors ${
                  activeBlock === 'heading' ? 'bg-blue-50/60' : ''
                }`}
              >
                <label htmlFor="sandbox-heading" className="sr-only">
                  Titre de l'exposé
                </label>
                <input
                  id="sandbox-heading"
                  type="text"
                  value={doc.headingText}
                  onChange={(e) =>
                    updateDoc((prev) => ({ ...prev, headingText: e.target.value }))
                  }
                  style={{ textAlign: doc.headingAlign }}
                  className={`w-full bg-transparent text-xl md:text-2xl text-slate-900 focus:outline-none ${
                    doc.headingBold ? 'font-bold' : 'font-normal'
                  }`}
                />
              </div>

              <div
                onClick={() => setActiveBlock('body')}
                className={`rounded-lg p-1.5 -mx-1.5 transition-colors ${
                  activeBlock === 'body' ? 'bg-blue-50/60' : ''
                }`}
              >
                <label htmlFor="sandbox-body" className="sr-only">
                  Paragraphe de l'exposé
                </label>
                <textarea
                  id="sandbox-body"
                  rows={3}
                  value={doc.bodyText}
                  onChange={(e) =>
                    updateDoc((prev) => ({ ...prev, bodyText: e.target.value }))
                  }
                  className={`w-full bg-transparent resize-none focus:outline-none leading-relaxed ${
                    doc.bodyFontSize === 'large' ? 'text-lg' : 'text-base'
                  } ${doc.bodyItalic ? 'italic' : ''} ${
                    doc.bodyUnderline ? 'underline decoration-2 underline-offset-4' : ''
                  } ${
                    doc.bodyColor === 'blue'
                      ? 'text-[#1A73E8]'
                      : doc.bodyColor === 'emerald'
                      ? 'text-emerald-700'
                      : 'text-slate-800'
                  } ${doc.bodyHighlight ? 'bg-yellow-200/80 px-1 rounded' : ''}`}
                />
              </div>

              <div
                onClick={() => setActiveBlock('list')}
                className={`rounded-lg p-1.5 -mx-1.5 transition-colors space-y-1.5 ${
                  activeBlock === 'list' ? 'bg-blue-50/60' : ''
                }`}
              >
                <p className="text-xs font-medium text-slate-500">
                  Les quatre planètes rocheuses :
                </p>
                {doc.listAsBullets ? (
                  <ul className="list-disc list-inside space-y-1 text-slate-800">
                    {doc.listItems.map((item, i) => (
                      <li key={i} className="text-base">
                        <input
                          type="text"
                          value={item}
                          aria-label={`Élément de liste ${i + 1}`}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateDoc((prev) => {
                              const nextItems = [...prev.listItems];
                              nextItems[i] = val;
                              return { ...prev, listItems: nextItems };
                            });
                          }}
                          className="bg-transparent focus:outline-none border-b border-transparent focus:border-slate-300 w-4/5"
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-1 text-slate-800">
                    {doc.listItems.map((item, i) => (
                      <div key={i} className="text-base">
                        <input
                          type="text"
                          value={item}
                          aria-label={`Ligne ${i + 1}`}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateDoc((prev) => {
                              const nextItems = [...prev.listItems];
                              nextItems[i] = val;
                              return { ...prev, listItems: nextItems };
                            });
                          }}
                          className="bg-transparent focus:outline-none border-b border-transparent focus:border-slate-300 w-4/5"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: 4 Guided Missions */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Tes 4 missions pratiques
              </h3>
              <span className="text-xs font-mono font-semibold text-[#1A73E8] dark:text-blue-400 tabular-nums">
                {completedMissions} / 4
              </span>
            </div>

            <div className="space-y-2">
              {[
                {
                  done: mission1Done,
                  title: '1. Renommer le fichier',
                  desc: 'Remplace « Document sans titre » en haut.',
                },
                {
                  done: mission2Done,
                  title: '2. Titre en Gras et Centré',
                  desc: 'Clique sur B (Gras) et Centrer.',
                },
                {
                  done: mission3Done,
                  title: '3. Mettre en valeur le texte',
                  desc: 'Change la couleur (A), souligne (U) ou surligne.',
                },
                {
                  done: mission4Done,
                  title: '4. Créer une liste à puces',
                  desc: 'Clique sur « Puces » pour la liste des planètes.',
                },
              ].map((m) => (
                <div
                  key={m.title}
                  className={`rounded-xl border p-3 transition-colors ${
                    m.done
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                      : 'bg-[#F8FAFC] dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        m.done
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                    <div className="space-y-0.5">
                      <p
                        className={`text-xs md:text-sm font-semibold ${
                          m.done
                            ? 'text-emerald-900 dark:text-emerald-200'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {m.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {completedMissions === 4 && (
              <div className="bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-xl p-3.5 space-y-2">
                <p className="text-xs md:text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Bravo ! 4 missions réussies.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('quiz')}
                  className="w-full px-4 py-2 text-xs md:text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-xl transition-colors cursor-pointer"
                >
                  Lancer le Grand Quiz
                </button>
              </div>
            )}
          </aside>
        </div>
      ) : quizFinished ? (
        /* Quiz Certificate View */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-400 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#1A73E8] dark:text-blue-400">
              Bilan du Grand Quiz
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              Ton score : {finalScore} / {QUIZ_QUESTIONS.length}
            </h3>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              {finalScore >= 8
                ? 'Félicitations ! Tu maîtrises déjà Google Docs comme un vrai expert.'
                : finalScore >= 5
                ? 'Bien joué ! N’hésite pas à revoir les menus pour viser le 10/10.'
                : 'C’est un bon début ! Revois les 8 zones et les 6 menus puis retente ta chance.'}
            </p>
          </div>

          <div className="bg-[#F8FAFC] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 max-w-lg mx-auto space-y-4">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Attestation d’atelier numérique · Google Docs
            </p>
            <div className="space-y-2">
              <label
                htmlFor="student-first-name"
                className="block text-xs text-slate-600 dark:text-slate-300"
              >
                Écris ton prénom pour personnaliser ton diplôme :
              </label>
              <input
                id="student-first-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Ton prénom (ex: Camille)"
                className="w-full max-w-xs mx-auto text-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:border-[#1A73E8] focus:outline-none"
              />
            </div>
            <p className="text-lg font-display font-bold text-slate-900 dark:text-slate-100">
              {studentName.trim()
                ? `Décerné à ${studentName.trim()}`
                : 'Décerné pour la réussite du parcours'}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              Score obtenu : <strong>{finalScore} / {QUIZ_QUESTIONS.length}</strong> bonnes réponses.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-xl transition-colors cursor-pointer"
            >
              Recommencer le quiz
            </button>
            <button
              type="button"
              onClick={() => setSubTab('sandbox')}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              Retourner au bac à sable
            </button>
          </div>
        </div>
      ) : (
        /* Active Quiz Two-Zone Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                Question <strong className="text-slate-900 dark:text-slate-100">{currentQIndex + 1}</strong> / {QUIZ_QUESTIONS.length}
              </span>
              {quizBestScore !== null && (
                <span>
                  Record : <strong className="text-slate-900 dark:text-slate-100">{quizBestScore}/{QUIZ_QUESTIONS.length}</strong>
                </span>
              )}
            </div>

            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1A73E8] transition-all duration-200"
                style={{
                  width: `${((currentQIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>

            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug text-balance">
              {currentQuestion.question}
            </h3>

            <div className="space-y-2">
              {currentQuestion.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                const isRightChoice = idx === currentQuestion.correctIndex;

                let btnStyle =
                  'bg-[#F8FAFC] dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';
                if (isAnswered) {
                  if (isRightChoice) {
                    btnStyle =
                      'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-700 text-emerald-950 dark:text-emerald-200 font-semibold';
                  } else if (isSelected && !isRightChoice) {
                    btnStyle =
                      'bg-red-50 dark:bg-red-950/60 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200';
                  } else {
                    btnStyle =
                      'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handlePickChoice(idx)}
                    className={`w-full flex items-center justify-between gap-3 text-left px-4 py-3 rounded-xl border text-sm md:text-base transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <span>{choice}</span>
                    {isAnswered && isRightChoice && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isRightChoice && (
                      <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  isCorrect
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-200'
                }`}
              >
                <p className="text-sm font-bold">
                  {isCorrect ? 'Bonne réponse !' : 'Pas tout à fait…'}
                </p>
                <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-xl transition-colors cursor-pointer"
                  >
                    {currentQIndex === QUIZ_QUESTIONS.length - 1
                      ? 'Voir mon diplôme'
                      : 'Question suivante'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Indice visuel</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {currentQuestion.screenshotHint}
              </span>
            </div>
            <div className="bg-white border border-slate-200 dark:border-slate-700 rounded-xl p-2 flex items-center justify-center max-h-[340px] overflow-hidden">
              <img
                src={currentQuestion.imageSrc}
                alt={currentQuestion.screenshotHint}
                className="max-h-[310px] w-auto object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
