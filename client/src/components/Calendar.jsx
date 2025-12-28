import { useState, useEffect } from 'react';
import { Edit, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import api from '../utils/api';

const Calendar = ({ settings, workers, shifts, onShiftUpdate, onEditWorker }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [processing, setProcessing] = useState(false);

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysCount = getDaysInMonth(year, month);
  const days = Array.from({ length: daysCount }, (_, i) => i + 1);

  const monthNames = ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"];

  const getShift = (workerId, day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return shifts.find(s => s.worker_id === workerId && s.date === dateStr);
  };

  const handleShiftChange = async (workerId, day, value) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    try {
      await api.post('/shifts/batch', {
        shifts: [{ worker_id: workerId, date: dateStr, shift_type: value }]
      });
      onShiftUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  
  const generateShifts = async () => {
      if (!confirm('Tato akce přepíše existující směny v tomto měsíci. Pokračovat?')) return;
      setProcessing(true);
      
      // Simple greedy generation
      // This is a very basic placeholder algorithm
      const newShifts = [];
      const mode = settings.shift_mode;
      
      // Target per day
      const dailyTargets = mode === 8 
        ? { R: settings.guards_morning, O: settings.guards_afternoon, N: settings.guards_night }
        : { D: settings.guards_day, N: settings.guards_night };
        
      const shiftTypes = mode === 8 ? ['R', 'O', 'N'] : ['D', 'N'];
      
      // Shuffle workers to distribute fairly
      const shuffledWorkers = [...workers].sort(() => 0.5 - Math.random());
      const workerLoads = {}; // worker_id -> count
      workers.forEach(w => workerLoads[w.id] = 0);

      for (let day = 1; day <= daysCount; day++) {
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          
          for (const type of shiftTypes) {
              const countNeeded = dailyTargets[type] || 0;
              let countAssigned = 0;
              
              // Try to assign workers
              for (const worker of shuffledWorkers) {
                  if (countAssigned >= countNeeded) break;
                  
                  // Check if worker is free this day (simplification: not checking double shifts for now since we build sequentially)
                  // In a real algo, we need to check previous day night shift (12h logic) etc.
                  // For this demo, we just assign if they don't have a shift this day yet.
                  const alreadyAssignedToday = newShifts.find(s => s.worker_id === worker.id && s.date === dateStr);
                  if (alreadyAssignedToday) continue;

                  // Basic constraint: max shifts (monthly_target)
                  // We can ignore it for hard requirements, but let's try to respect it loosely
                  if (workerLoads[worker.id] >= settings.monthly_target + 5) continue; // +5 buffer
                  
                  newShifts.push({
                      worker_id: worker.id,
                      date: dateStr,
                      shift_type: type
                  });
                  workerLoads[worker.id]++;
                  countAssigned++;
              }
          }
          // Rotate workers list to balance start
          shuffledWorkers.push(shuffledWorkers.shift());
      }
      
      try {
          await api.post('/shifts/batch', { shifts: newShifts });
          onShiftUpdate();
      } catch (err) {
          console.error(err);
      } finally {
          setProcessing(false);
      }
  };

  const getShiftColor = (type) => {
      switch(type) {
          case 'R': return 'bg-yellow-200';
          case 'O': return 'bg-blue-200';
          case 'N': return 'bg-gray-400 text-white';
          case 'D': return 'bg-orange-300';
          default: return 'bg-white';
      }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-4">
            <button onClick={handlePrevMonth} className="p-1 hover:bg-gray-200 rounded"><ChevronLeft /></button>
            <h2 className="text-xl font-bold">{monthNames[month]} {year}</h2>
            <button onClick={handleNextMonth} className="p-1 hover:bg-gray-200 rounded"><ChevronRight /></button>
        </div>
        
        <button 
            onClick={generateShifts}
            disabled={processing}
            className="flex items-center px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
        >
            <Zap size={18} className="mr-2" />
            {processing ? 'Generuji...' : 'Automaticky naplánovat'}
        </button>
      </div>

      <div className="overflow-x-auto border rounded">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 min-w-[200px] sticky left-0 bg-gray-100 z-10 text-left">Pracovník</th>
              <th className="border p-2 min-w-[80px]">Fond</th>
              {days.map(d => (
                <th key={d} className="border p-1 w-[40px] text-center">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {workers.map(worker => {
                const workerShifts = shifts.filter(s => s.worker_id === worker.id && s.date.startsWith(`${year}-${String(month+1).padStart(2, '0')}`));
                const shiftCount = workerShifts.length;
                
                return (
                  <tr key={worker.id} className="hover:bg-gray-50">
                    <td className="border p-2 sticky left-0 bg-white z-10 flex justify-between items-center group">
                      <span className="font-medium truncate">{worker.last_name} {worker.first_name}</span>
                      <button 
                        onClick={() => onEditWorker(worker)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-gray-500 hover:text-blue-500"
                      >
                        <Edit size={14} />
                      </button>
                    </td>
                    <td className="border p-2 text-center">
                        {shiftCount} / {settings.monthly_target}
                    </td>
                    {days.map(d => {
                      const shift = getShift(worker.id, d);
                      const shiftType = shift?.shift_type || '';
                      
                      return (
                        <td key={d} className={`border p-0 text-center relative ${getShiftColor(shiftType)}`}>
                          <select 
                            className={`w-full h-full p-1 bg-transparent text-center appearance-none focus:outline-none cursor-pointer`}
                            value={shiftType}
                            onChange={(e) => handleShiftChange(worker.id, d, e.target.value)}
                          >
                            <option value=""></option>
                            {settings.shift_mode === 8 ? (
                                <>
                                    <option value="R">R</option>
                                    <option value="O">O</option>
                                    <option value="N">N</option>
                                </>
                            ) : (
                                <>
                                    <option value="D">D</option>
                                    <option value="N">N</option>
                                </>
                            )}
                          </select>
                        </td>
                      );
                    })}
                  </tr>
                );
            })}
            {workers.length === 0 && (
                <tr>
                    <td colSpan={days.length + 2} className="text-center p-8 text-gray-500">
                        Zatím žádní pracovníci. Přidejte pracovníky pomocí tlačítka "Přidat strážného".
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 flex space-x-4 text-sm">
          <span className="font-bold">Legenda:</span>
          {settings.shift_mode === 8 ? (
              <>
                <span className="flex items-center"><div className="w-4 h-4 bg-yellow-200 mr-1 border"></div> R - Ranní</span>
                <span className="flex items-center"><div className="w-4 h-4 bg-blue-200 mr-1 border"></div> O - Odpolední</span>
                <span className="flex items-center"><div className="w-4 h-4 bg-gray-400 mr-1 border"></div> N - Noční</span>
              </>
          ) : (
              <>
                <span className="flex items-center"><div className="w-4 h-4 bg-orange-300 mr-1 border"></div> D - Denní</span>
                <span className="flex items-center"><div className="w-4 h-4 bg-gray-400 mr-1 border"></div> N - Noční</span>
              </>
          )}
      </div>
    </div>
  );
};

export default Calendar;
