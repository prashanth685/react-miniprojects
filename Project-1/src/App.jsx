import React, { useEffect, useState } from "react";

const App = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [running]);

  const minutes = ("0" + Math.floor((time / 60000) % 60)).slice(-2);
  const seconds = ("0" + Math.floor((time / 1000) % 60)).slice(-2);
  const milliseconds = ("0" + Math.floor((time / 10) % 100)).slice(-2);

  return (
    <div className="max-w-md flex flex-col items-center justify-center py-8 gap-3">
      <h1 className="text-2xl font-semibold">01. Stop Watch</h1>

      <div className="text-xl font-semibold">
        <span>{minutes}:</span>
        <span>{seconds}:</span>
        <span>{milliseconds}</span>
      </div>

      <div className="flex gap-3">
        {running ? (
          <button
            className="border rounded py-1 px-3"
            onClick={() => setRunning(false)}
          >
            Stop
          </button>
        ) : (
          <button
            className="border rounded py-1 px-3"
            onClick={() => setRunning(true)}
          >
            Start
          </button>
        )}

        <button className="border rounded py-1 px-3" onClick={() => setTime(0)}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
