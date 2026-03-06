"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppIcon } from "../../../components/icons";

const quizModes = {
  1: {
    label: "Type 1 - Mastery",
    detail:
      "Majority text-based questions and answers with a smaller number of image questions.",
    rush: false,
    seconds: 0,
  },
  2: {
    label: "Type 2 - Visual Pop-up",
    detail: "Image-led quiz mode with popup visual interpretation.",
    rush: false,
    seconds: 0,
  },
  3: {
    label: "Type 3 - Smart Challenge",
    detail:
      "Scenario-focused quiz. For Road Signs this mode includes timer presets and difficulty tabs.",
    rush: false,
    seconds: 0,
  },
  4: {
    label: "Type 4 - Rush Quiz",
    detail: "Timed challenge mode with strict countdown pressure.",
    rush: true,
    seconds: 180,
  },
};

const roadSignsType3Presets = [
  {
    id: "easy-20",
    label: "8 min / 20 Q / Easy",
    seconds: 480,
    questions: 20,
    difficulty: "easy",
  },
  {
    id: "medium-45",
    label: "15 min / 45 Q / Medium",
    seconds: 900,
    questions: 45,
    difficulty: "medium",
  },
  {
    id: "hard-90",
    label: "30 min / 90 Q / Hard",
    seconds: 1800,
    questions: 90,
    difficulty: "hard",
  },
];

function shuffleQuestionOptions(question, seed) {
  const indexes = [0, 1, 2, 3];
  const seeded = Math.max(seed, 1);

  for (let i = indexes.length - 1; i > 0; i -= 1) {
    const swapIndex = (seeded * (i + 3) + i * 7) % (i + 1);
    [indexes[i], indexes[swapIndex]] = [indexes[swapIndex], indexes[i]];
  }

  const mappedOptions = indexes.map((index) => question.options[index]);

  return {
    ...question,
    options: mappedOptions,
    answer: indexes.indexOf(question.answer),
  };
}

function buildStandardQuestionSet(source, quizType) {
  const targetCount = 20;
  const withImage = source.filter((item) => item.image);
  const withoutImage = source.filter((item) => !item.image);
  const duplicateWithUniqueIds = (items) =>
    Array.from({ length: targetCount }, (_, index) => {
      const question = items[index % items.length];
      return {
        ...question,
        id: `${question.id}-std-${index + 1}`,
      };
    });

  if (!source.length) {
    return [];
  }

  if (quizType === 1) {
    const prioritized = [...withoutImage, ...withoutImage, ...withImage];
    return duplicateWithUniqueIds(prioritized);
  }

  if (quizType === 2) {
    const prioritized = [...withImage, ...withoutImage, ...withImage];
    return duplicateWithUniqueIds(prioritized);
  }

  if (quizType === 3) {
    return duplicateWithUniqueIds([...source].reverse());
  }

  return duplicateWithUniqueIds(source);
}

function buildRoadSignsQuestionSet(source, count, difficulty) {
  const expanded = Array.from({ length: count }, (_, index) => {
    const sourceQuestion = source[index % source.length];
    const question = {
      ...sourceQuestion,
      id: `${sourceQuestion.id}-${index + 1}`,
    };

    if (difficulty === "hard") {
      return shuffleQuestionOptions(question, index + 11);
    }

    if (difficulty === "medium" && index % 2 === 0) {
      return shuffleQuestionOptions(question, index + 7);
    }

    return question;
  });

  return expanded;
}

function formatTime(seconds) {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60)
    .toString()
    .padStart(2, "0");
  const secs = (safe % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

export default function QuizExperience({ track, type, trackData }) {
  const mode = quizModes[type] || quizModes[1];
  const isRoadSignsPopupMode =
    track === "road-signs" && (type === 3 || type === 4);
  const isRoadSignsType3 = track === "road-signs" && type === 3;

  const [activePresetId, setActivePresetId] = useState(
    roadSignsType3Presets[0].id,
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [resolved, setResolved] = useState({});
  const [skippedCount, setSkippedCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(mode.seconds);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [popupImage, setPopupImage] = useState(null);
  const [progressStates, setProgressStates] = useState({});

  const completionSavedRef = useRef(false);
  const correctAudioRef = useRef(null);
  const incorrectAudioRef = useRef(null);
  const timeoutAudioRef = useRef(null);

  const activePreset = useMemo(
    () =>
      roadSignsType3Presets.find((preset) => preset.id === activePresetId) ||
      roadSignsType3Presets[0],
    [activePresetId],
  );

  const questions = useMemo(() => {
    if (isRoadSignsType3) {
      return buildRoadSignsQuestionSet(
        trackData.questions,
        activePreset.questions,
        activePreset.difficulty,
      );
    }

    if (track === "road-signs" && type === 4) {
      return buildRoadSignsQuestionSet(trackData.questions, 25, "hard");
    }

    return buildStandardQuestionSet(trackData.questions, type);
  }, [
    activePreset.difficulty,
    activePreset.questions,
    isRoadSignsType3,
    track,
    trackData.questions,
    type,
  ]);

  const hasTimer = mode.rush || isRoadSignsType3;
  const timeBudget = isRoadSignsType3 ? activePreset.seconds : mode.seconds;

  useEffect(() => {
    correctAudioRef.current = new Audio("/audiofolder/correct.mp3");
    incorrectAudioRef.current = new Audio("/audiofolder/incorrect.mp3");
    timeoutAudioRef.current = new Audio("/audiofolder/timeout.mp3");
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
    setResolved({});
    setSkippedCount(0);
    setWrongCount(0);
    setSelectedOption(null);
    setShowHint(false);
    setPopupImage(null);
    setProgressStates({});
    setIsTimeUp(false);
    setTimeLeft(timeBudget);
    completionSavedRef.current = false;
  }, [timeBudget]);

  const answeredCount = Object.keys(resolved).length;
  const correctCount = Object.values(resolved).filter(
    (value) => value === "correct",
  ).length;
  const quizComplete = answeredCount >= questions.length || isTimeUp;
  const accuracy = answeredCount
    ? Math.round((correctCount / answeredCount) * 100)
    : 0;

  const currentQuestion =
    questions[Math.min(currentIndex, questions.length - 1)];

  useEffect(() => {
    if (!hasTimer || quizComplete) {
      return;
    }

    if (timeLeft <= 0) {
      setIsTimeUp(true);
      timeoutAudioRef.current?.play().catch(() => {});
      return;
    }

    const timerId = window.setInterval(() => {
      setTimeLeft((previous) => previous - 1);
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [hasTimer, quizComplete, timeLeft]);

  useEffect(() => {
    if (!quizComplete || completionSavedRef.current) {
      return;
    }

    completionSavedRef.current = true;
    if (typeof window === "undefined") {
      return;
    }

    try {
      const stats = JSON.parse(
        window.localStorage.getItem("goDomainStats") || "{}",
      );
      const quizAttempts = Array.isArray(stats.quizAttempts)
        ? stats.quizAttempts
        : [];

      quizAttempts.push({
        id: `${track}-${type}-${Date.now()}`,
        date: new Date().toISOString(),
        track,
        type,
        score: correctCount,
        total: questions.length,
        accuracy,
        skipped: skippedCount,
        wrongAttempts: wrongCount,
        timed: hasTimer,
        timeBudget,
        timeLeft,
      });

      stats.quizAttempts = quizAttempts.slice(-500);
      window.localStorage.setItem("goDomainStats", JSON.stringify(stats));
    } catch {
      // Ignore malformed local storage payloads.
    }
  }, [
    accuracy,
    correctCount,
    hasTimer,
    questions.length,
    quizComplete,
    skippedCount,
    timeBudget,
    timeLeft,
    track,
    type,
    wrongCount,
  ]);

  const moveToNext = (force = false) => {
    if (
      !force &&
      currentQuestion &&
      resolved[currentQuestion.id] === undefined
    ) {
      return;
    }

    setShowHint(false);
    setSelectedOption(null);
    setPopupImage(null);
    setCurrentIndex((previous) => Math.min(previous + 1, questions.length - 1));
  };

  const onAnswer = (optionIndex) => {
    if (quizComplete || !currentQuestion) {
      return;
    }

    const alreadyResolved = resolved[currentQuestion.id] !== undefined;
    if (alreadyResolved && !isRoadSignsPopupMode) {
      return;
    }

    const isCorrect = optionIndex === currentQuestion.answer;
    setSelectedOption(optionIndex);
    setProgressStates((previous) => ({
      ...previous,
      [currentQuestion.id]: isCorrect ? "correct" : "incorrect",
    }));

    if (isCorrect) {
      correctAudioRef.current?.play().catch(() => {});
      setResolved((previous) => ({
        ...previous,
        [currentQuestion.id]: "correct",
      }));

      if (isRoadSignsPopupMode) {
        window.setTimeout(() => {
          if (Object.keys(resolved).length + 1 < questions.length) {
            moveToNext(true);
          }
        }, 340);
      }
      return;
    }

    incorrectAudioRef.current?.play().catch(() => {});
    setWrongCount((previous) => previous + 1);

    if (!isRoadSignsPopupMode) {
      setResolved((previous) => ({
        ...previous,
        [currentQuestion.id]: "incorrect",
      }));
    }
  };

  const onSkip = () => {
    if (quizComplete || !currentQuestion || resolved[currentQuestion.id]) {
      return;
    }

    setResolved((previous) => ({
      ...previous,
      [currentQuestion.id]: "skipped",
    }));
    setProgressStates((previous) => ({
      ...previous,
      [currentQuestion.id]: "skipped",
    }));
    setSkippedCount((previous) => previous + 1);
    moveToNext(true);
  };

  const onReset = () => {
    setCurrentIndex(0);
    setResolved({});
    setSkippedCount(0);
    setWrongCount(0);
    setSelectedOption(null);
    setShowHint(false);
    setPopupImage(null);
    setProgressStates({});
    setIsTimeUp(false);
    setTimeLeft(timeBudget);
    completionSavedRef.current = false;
  };

  const hintText =
    currentQuestion?.hint ||
    "Focus on sign category first, then apply right-of-way and regulation logic.";

  const currentResolvedState = currentQuestion
    ? resolved[currentQuestion.id]
    : null;

  return (
    <>
      <section className="reveal-up section-shell mt-8 rounded-3xl p-6 md:p-10">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--brand-b)]">
          <AppIcon name={trackData.icon} className="h-4 w-4" />
          {trackData.title}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {mode.label}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-soft">{mode.detail}</p>

        {isRoadSignsType3
          ? <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--brand-a)]">
                Timer & Difficulty Tabs
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {roadSignsType3Presets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActivePresetId(preset.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      activePresetId === preset.id
                        ? "accent-pill"
                        : "border-[var(--border)] bg-[var(--surface-2)] text-soft hover:scale-[1.03]"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          : null}

        {hasTimer
          ? <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--warning-border)] bg-[var(--warning-bg)] px-3 py-1 text-sm font-semibold text-[var(--warning-text)]">
              <AppIcon name="clock" className="h-4 w-4" />
              Time Left: {formatTime(timeLeft)}
            </p>
          : null}
      </section>

      <section className="section-shell mt-8 rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-soft">
            Question {Math.min(currentIndex + 1, questions.length)} of{" "}
            {questions.length}
          </p>
          <div className="inline-flex items-center gap-4 text-sm">
            <span className="font-semibold text-[var(--success-text)]">
              Correct: {correctCount}
            </span>
            <span className="font-semibold text-[var(--danger-text)]">
              Incorrect: {wrongCount}
            </span>
            <span className="font-semibold text-[var(--warning-text)]">
              Skipped: {skippedCount}
            </span>
          </div>
        </div>

        <div className="scroll-pretty mt-4 overflow-x-auto pb-1">
          <div className="flex min-w-max items-center gap-1">
            {questions.map((question, index) => {
              const status = progressStates[question.id];
              const isCurrent =
                !quizComplete &&
                index === Math.min(currentIndex, questions.length - 1);

              return (
                <span
                  key={question.id}
                  title={`Question ${index + 1}`}
                  className={`h-2 w-4 rounded-full border transition-colors ${
                    status === "correct"
                      ? "border-[var(--success-border)] bg-[var(--success-text)]"
                      : status === "incorrect"
                        ? "border-[var(--danger-border)] bg-[var(--danger-text)]"
                        : status === "skipped"
                          ? "border-[var(--warning-border)] bg-[var(--warning-text)]"
                          : isCurrent
                            ? "border-[var(--brand-a)] bg-[var(--brand-a-soft)]"
                            : "border-[var(--border)] bg-[var(--surface-2)]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {quizComplete
          ? <article className="mt-6 overflow-hidden rounded-3xl border border-[var(--border)] bg-[linear-gradient(130deg,var(--brand-a-soft),var(--brand-b-soft))] p-6 shadow-[0_26px_70px_-38px_rgba(6,18,24,0.7)]">
              <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-45" />
              <p className="relative inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-a)]">
                <AppIcon name="spark" className="h-4 w-4" />
                Quiz Complete
              </p>
              <h2 className="relative mt-3 font-display text-3xl font-semibold">
                Great attempt. Results are ready.
              </h2>
              <div className="relative stagger-grid mt-5 grid gap-3 md:grid-cols-4">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-soft">
                    Score
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[var(--success-text)]">
                    {correctCount}/{questions.length}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-soft">
                    Accuracy
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[var(--brand-a)]">
                    {accuracy}%
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-soft">
                    Incorrect
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[var(--danger-text)]">
                    {wrongCount}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-soft">
                    Skipped
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[var(--warning-text)]">
                    {skippedCount}
                  </p>
                </div>
              </div>
              <div className="relative mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="accent-button shine-hover rounded-full px-5 py-2.5 text-sm font-semibold transition hover:scale-[1.05]"
                >
                  Retry Quiz
                </button>
                <Link
                  href="/studyMaterials"
                  className="soft-button shine-hover rounded-full px-5 py-2.5 text-sm font-semibold transition hover:scale-[1.05]"
                >
                  Back to Study Materials
                </Link>
              </div>
            </article>
          : <article className="mt-6 card-glass interactive-card rounded-2xl p-5">
              {!isRoadSignsPopupMode
                ? <>
                    <h2 className="font-display text-2xl font-semibold">
                      {currentQuestion.prompt}
                    </h2>
                    {currentQuestion.image
                      ? <button
                          type="button"
                          onClick={() => setPopupImage(currentQuestion.image)}
                          className="soft-button mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]"
                        >
                          <AppIcon name="spark" className="h-4 w-4" />
                          Open Image Popup
                        </button>
                      : null}

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {currentQuestion.options.map((option, optionIndex) => {
                        const isCorrectOption =
                          optionIndex === currentQuestion.answer;
                        const isSelected = selectedOption === optionIndex;

                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => onAnswer(optionIndex)}
                            disabled={currentResolvedState !== undefined}
                            className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                              currentResolvedState !== undefined &&
                              isCorrectOption
                                ? "state-correct"
                                : currentResolvedState === "incorrect" &&
                                    isSelected
                                  ? "state-incorrect"
                                  : "border-[var(--border)] bg-[var(--surface-2)] text-soft hover:border-[color:color-mix(in_srgb,var(--brand-a)_45%,transparent)]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </>
                : <div className="text-sm text-soft">
                    Popup mode is active for this quiz type.
                  </div>}

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((value) => !value)}
                  aria-pressed={showHint}
                  className="soft-button rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition hover:scale-[1.03]"
                >
                  Hint
                </button>
                <button
                  type="button"
                  onClick={onSkip}
                  className="state-warning rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition hover:scale-[1.03]"
                >
                  Skip
                </button>
                {!isRoadSignsPopupMode
                  ? <button
                      type="button"
                      onClick={moveToNext}
                      disabled={
                        currentIndex === questions.length - 1 ||
                        currentResolvedState === undefined
                      }
                      className="accent-button rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      Next
                    </button>
                  : null}
              </div>

              {showHint
                ? <p className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm text-soft">
                    <span className="font-semibold text-[var(--brand-a)]">
                      Hint:
                    </span>{" "}
                    {hintText}
                  </p>
                : null}

              {!isRoadSignsPopupMode && currentResolvedState !== undefined
                ? <p className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm text-soft">
                    <span className="font-semibold text-[var(--brand-a)]">
                      Explanation:
                    </span>{" "}
                    {currentQuestion.explanation ||
                      "Apply sign category and road-priority rules for this answer."}
                  </p>
                : null}
            </article>}
      </section>

      {isRoadSignsPopupMode && !quizComplete
        ? <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-white/20 bg-[linear-gradient(150deg,#10252c,#112f36)] text-white shadow-[0_28px_90px_-34px_rgba(0,0,0,0.8)]">
              <div className="border-b border-white/15 px-5 py-4">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/80">
                  <AppIcon name="sign" className="h-4 w-4" />
                  Popup Image Quiz
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {currentQuestion.prompt}
                </h3>
              </div>

              <img
                src={
                  currentQuestion.image ||
                  "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80"
                }
                alt={currentQuestion.prompt}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <div className="grid grid-cols-2 gap-3">
                  {currentQuestion.options.map((option, optionIndex) => {
                    const isCorrectOption =
                      optionIndex === currentQuestion.answer;
                    const isSelected = selectedOption === optionIndex;
                    const correctAndSelected = isCorrectOption && isSelected;
                    const wrongAndSelected = !isCorrectOption && isSelected;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => onAnswer(optionIndex)}
                        className={`rounded-xl border px-3 py-3 text-left text-sm transition ${
                          correctAndSelected
                            ? "state-correct"
                            : wrongAndSelected
                              ? "state-incorrect"
                              : "border-white/20 bg-white/8 text-white hover:border-[#7ee7ec]/55"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((value) => !value)}
                    aria-pressed={showHint}
                    className="rounded-full border border-white/28 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:scale-[1.03]"
                  >
                    Hint
                  </button>
                  <button
                    type="button"
                    onClick={onSkip}
                    className="rounded-full border border-[#ffaf7b]/45 bg-[#ffaf7b]/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#fff1e7] transition hover:scale-[1.03]"
                  >
                    Skip
                  </button>
                </div>

                {showHint
                  ? <p className="mt-3 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm text-white/90">
                      <span className="font-semibold text-[#7ceef4]">
                        Hint:
                      </span>{" "}
                      {hintText}
                    </p>
                  : null}
              </div>
            </div>
          </div>
        : null}

      {popupImage && !isRoadSignsPopupMode
        ? <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/25 bg-[#0f1d24]">
              <div className="flex items-center justify-between border-b border-white/20 px-4 py-3">
                <p className="text-sm font-semibold text-white">
                  Question Image
                </p>
                <button
                  type="button"
                  onClick={() => setPopupImage(null)}
                  className="rounded-full border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                >
                  Close
                </button>
              </div>
              <img
                src={popupImage}
                alt="Quiz question visual"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
          </div>
        : null}
    </>
  );
}
