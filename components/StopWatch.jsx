import { useState } from "react";

function StopWatch() {
  const [intervalIdFun, setIntervalIdFun] = useState(null);
  const [duration, setDuration] = useState("00:00:00");
  const [startTimeValue, setStartTimeValue] = useState(0);
  const [isPause, setIsPause] = useState(false);
  const [pauseTime, setPauseTime] = useState(0);

  function formatTime(ms) {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  const logTime = (startTime) => {
    const latestTimeInMili = new Date();
    const latestTime = latestTimeInMili.getTime();
    const duration = formatTime(latestTime - startTime);
    setDuration(duration);
  };

  function getTimeWatch(startPauseValue = 0) {
    const startTimeInMili = new Date();
    let startTime = startTimeInMili.getTime();
    setStartTimeValue(startTime);

    if (startPauseValue) {
      startTime = startPauseValue;
      setStartTimeValue(startTime);
    }

    logTime(startTime); //
    const intervalId = setInterval(() => {
      logTime(startTime);
    }, 1000);
    setIntervalIdFun(intervalId);
  }

  const startHandler = () => {
    getTimeWatch();
  };

  const resetHandler = () => {
    clearInterval(intervalIdFun);
    setIntervalIdFun(null);
    setDuration("00:00:00");
    setStartTimeValue(0);
    setPauseTime(0);
    setIsPause(false);
  };

  const pauseHandler = () => {
    if (!isPause) {
      const now = new Date();
      logTime(startTimeValue); //
      setPauseTime(now.getTime());
      clearInterval(intervalIdFun);
      setIsPause(true);
    } else {
      const now = new Date();
      const calculateTime = now.getTime() - pauseTime;
      const latestStartValue = startTimeValue + calculateTime;
      getTimeWatch(latestStartValue);
      setIsPause(false);
    }
  };

  return (
    <div>
      <h2>Stop Watch Timer</h2>
      <button onClick={startHandler} disabled={intervalIdFun !== null}>
        Start
      </button>
      <button onClick={resetHandler} disabled={intervalIdFun === null}>
        Reset
      </button>
      <button onClick={pauseHandler} disabled={intervalIdFun === null}>
        {isPause ? "Continue" : "Pause"}
      </button>
      <div>{duration}</div>
    </div>
  );
}

export default StopWatch;
