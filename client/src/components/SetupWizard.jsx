import { useState } from 'react';
import api from '../utils/api';

const SetupWizard = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [mode, setMode] = useState(8);
  const [guards, setGuards] = useState({
    morning: 1,
    afternoon: 1,
    night: 1,
    day: 1
  });

  const handleModeSelect = (selectedMode) => {
    setMode(selectedMode);
    setStep(2);
  };

  const handleSave = async () => {
    try {
      await api.put('/settings', {
        shift_mode: mode,
        guards_morning: guards.morning,
        guards_afternoon: guards.afternoon,
        guards_night: guards.night,
        guards_day: guards.day,
        setup_completed: 1
      });
      onComplete();
    } catch (err) {
      console.error('Failed to save settings', err);
    }
  };

  if (step === 1) {
    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded shadow-lg w-96 text-center">
          <h2 className="text-2xl font-bold mb-6">Vyberte režim směn</h2>
          <div className="space-y-4">
            <button
              onClick={() => handleModeSelect(8)}
              className="w-full bg-blue-500 text-white p-4 rounded hover:bg-blue-600 font-bold"
            >
              8 hodinový provoz
              <div className="text-sm font-normal mt-1">(Ranní, Odpolední, Noční)</div>
            </button>
            <button
              onClick={() => handleModeSelect(12)}
              className="w-full bg-purple-500 text-white p-4 rounded hover:bg-purple-600 font-bold"
            >
              12 hodinový provoz
              <div className="text-sm font-normal mt-1">(Denní, Noční)</div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Počet strážných</h2>
        <div className="space-y-4">
          {mode === 8 ? (
            <>
              <div>
                <label className="block text-gray-700">Ranní</label>
                <input
                  type="number"
                  min="0"
                  className="w-full border p-2 rounded"
                  value={guards.morning}
                  onChange={(e) => setGuards({ ...guards, morning: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="block text-gray-700">Odpolední</label>
                <input
                  type="number"
                  min="0"
                  className="w-full border p-2 rounded"
                  value={guards.afternoon}
                  onChange={(e) => setGuards({ ...guards, afternoon: parseInt(e.target.value) || 0 })}
                />
              </div>
            </>
          ) : (
            <div>
              <label className="block text-gray-700">Denní</label>
              <input
                type="number"
                min="0"
                className="w-full border p-2 rounded"
                value={guards.day}
                onChange={(e) => setGuards({ ...guards, day: parseInt(e.target.value) || 0 })}
              />
            </div>
          )}
          
          <div>
            <label className="block text-gray-700">Noční</label>
            <input
              type="number"
              min="0"
              className="w-full border p-2 rounded"
              value={guards.night}
              onChange={(e) => setGuards({ ...guards, night: parseInt(e.target.value) || 0 })}
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 mt-4"
          >
            Dokončit nastavení
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetupWizard;
