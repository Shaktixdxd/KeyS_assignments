
import React, { useState } from 'react';

 function Hooksdemo() {
  const oldInstrument = 'Drums';
  const [newInstrument, setNewInstrument] = useState(''); // initially blank

  const handleShow = () => setNewInstrument('Violin');

  return (
    <div style={{ padding: 16 }}>
      <p>Old instrument: {oldInstrument}</p>
      <p>New Instrument: {newInstrument || ''}</p>

      <button onClick={handleShow} style={{ marginTop: 16 }}>Show</button>
    </div>
  );
}
export default Hooksdemo;
