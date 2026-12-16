import { useState } from "react";

function TimerWatch() {
  // User input
  const [userMinutes, setUserMinutes] = useState(1);
  const [remainingMinutes, setRemainingMinutes] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isStopWatch, setIsStopWatch] = useState(false);
  const [intervalIdFun, setIntervalIdFun] = useState(null);
  const [pauseSec, setPauseSec] = useState(0);
  const [isPause, setIsPause] = useState(false);
  const totalSeconds = Number(userMinutes) * 60;
  const secondsLeft = remainingMinutes * 60 + remainingSeconds;
  const timerProgress =
    isStopWatch && secondsLeft === 0
      ? 100
      : Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100));

  // Timer function
  function TimerApp() {
    setIsStopWatch(true);
    let minutes = Number(userMinutes);
    if (!Number.isFinite(minutes) || minutes <= 0) return;

    let systemRemainingSeconds = null;
    if (!isPause) {
      systemRemainingSeconds = Math.floor(minutes * 60) - 1;
    } else {
      systemRemainingSeconds = pauseSec - 1;
    }
    const logTime = () => {
      const mins = Math.floor(systemRemainingSeconds / 60);
      const secs = systemRemainingSeconds % 60;
      setRemainingMinutes(mins);
      setRemainingSeconds(secs);
      setPauseSec(systemRemainingSeconds);
      if (systemRemainingSeconds-- <= 0) {
        clearInterval(intervalId);
        setIsStopWatch(false);
      }
    };
    logTime();
    const intervalId = setInterval(logTime, 1000);
    setIntervalIdFun(intervalId);
  }

  // start btn click
  const handleStart = () => {
    TimerApp();
  };

  // reset btn click
  const resetHandler = () => {
    setUserMinutes(1);
    setIsStopWatch(false);
    setRemainingMinutes(0);
    setRemainingSeconds(0);
    clearInterval(intervalIdFun);
  };

  // pause btn click
  const pauseHandler = () => {
    if (isPause) {
      TimerApp();
    } else {
      clearInterval(intervalIdFun);
    }
    setIsPause(!isPause);
  };

  return (
    <div>
      <h2>Timer App</h2>
      <label htmlFor="minutes">Minutes: </label>
      <select
        id="minutes"
        disabled={isStopWatch}
        value={userMinutes}
        onChange={(event) => setUserMinutes(event.target.value)}
      >
        {Array.from({ length: 60 }, (_, index) => index + 1).map((minute) => (
          <option key={minute} value={minute}>
            {minute}
          </option>
        ))}
      </select>
      <button disabled={isStopWatch} type="button" onClick={handleStart}>
        Start
      </button>
      <button disabled={!isStopWatch} type="button" onClick={pauseHandler}>
        {isPause ? "Continue" : "Pause"}
      </button>
      <button disabled={!isStopWatch} type="button" onClick={resetHandler}>
        Reset
      </button>
      <div
        className="timer-display"
        role="timer"
        aria-live="polite"
        style={{ "--timer-progress": `${timerProgress}%` }}
      >
        <span className="timer-label">Remaining time</span>
        <span className="timer-value">
          {`${remainingMinutes}:${String(remainingSeconds).padStart(2, "0")}`}
        </span>
      </div>
    </div>
  );
}
export default TimerWatch;
