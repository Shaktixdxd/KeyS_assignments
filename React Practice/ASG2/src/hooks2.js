import React, { useState, useEffect } from 'react';

function HooksSample() {
  const [mathsMarks, setMathsMarks] = useState(50);
  const [chemMarks, setChemMarks] = useState(60);
  const [physicsMarks, setPhysicsMarks] = useState(70);
  const [sumTotal, setSumTotal] = useState(0);
  const [studentName] = useState("Shakti Singh");
  const [studentAge] = useState(20);

  useEffect(() => {
    if (sumTotal !== 0)
      setSumTotal(mathsMarks + chemMarks + physicsMarks);
  }, [mathsMarks, chemMarks, physicsMarks]);

  function updateScores() {
    setMathsMarks(mathsMarks + 10);
    setChemMarks(chemMarks + 10);
    setPhysicsMarks(physicsMarks + 10);
  }

  return (
    <div style={{ padding: 16 }}>
      <p>
        name: {studentName}
        <span style={{ marginLeft: 20 }}> age: {studentAge}</span>
      </p>

      <p>total: {sumTotal !== 0 ? sumTotal : ""}</p>
      <p>math: {mathsMarks}</p>
      <p>chemistry: {chemMarks}</p>
      <p>phy: {physicsMarks}</p>

      <button onClick={updateScores} style={{ marginTop: 16 }}>
        Show
      </button>
    </div>
  );
}

export default HooksSample;
