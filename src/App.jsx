import TimeWatch from "../components/TimerWatch";
import StopWatch from "../components/StopWatch";
import { useState } from "react";

function App() {
  const [isTimerWatchComponent, setIsTimerWatchComponent] = useState(false);
  const timerWatchHandler = () => {
    setIsTimerWatchComponent(true);
  };
  const stopWatchHandler = () => {
    setIsTimerWatchComponent(false);
  };
  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Timekeeper</h1>
        <p>Choose a clock to get started.</p>
      </header>
      <nav className="mode-switch" aria-label="Choose a clock">
        <button
          id="TimerWatchBtn"
          type="button"
          aria-pressed={isTimerWatchComponent}
          onClick={timerWatchHandler}
        >
          Timer Watch
        </button>
        <button
          id="StopWatchBtn"
          type="button"
          aria-pressed={!isTimerWatchComponent}
          onClick={stopWatchHandler}
        >
          Stop Watch
        </button>
      </nav>
      <section className="watch-panel">
        {isTimerWatchComponent ? <TimeWatch /> : <StopWatch />}
      </section>
    </main>
  );
}
export default App;
