import { useState, useEffect } from 'react';
import api from '../utils/api';

const SettingsModal = ({ settings, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    shift_mode: 8,
    guards_morning: 1,
    guards_afternoon: 1,
    guards_night: 1,
    guards_day: 1,
    monthly_target: 20
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        shift_mode: settings.shift_mode,
        guards_morning: settings.guards_morning,
        guards_afternoon: settings.guards_afternoon,
        guards_night: settings.guards_night,
        guards_day: settings.guards_day,
        monthly_target: settings.monthly_target
      });
    }
  }, [settings]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/settings', formData);
      onSave();
    } catch (err) {
      console.error(err);
      alert('Chyba při ukládání');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-[500px]">
        <h2 className="text-xl font-bold mb-4">Nastavení plánování</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Režim směn</label>
            <select name="shift_mode" value={formData.shift_mode} onChange={handleChange} className="w-full border p-2 rounded">
              <option value={8}>8 hodinový (Ranní, Odpolední, Noční)</option>
              <option value={12}>12 hodinový (Denní, Noční)</option>
            </select>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Počet strážných na směnu</h3>
            {formData.shift_mode === 8 ? (
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs text-gray-600">Ranní</label>
                  <input type="number" name="guards_morning" value={formData.guards_morning} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600">Odpolední</label>
                  <input type="number" name="guards_afternoon" value={formData.guards_afternoon} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600">Noční</label>
                  <input type="number" name="guards_night" value={formData.guards_night} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-600">Denní</label>
                  <input type="number" name="guards_day" value={formData.guards_day} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600">Noční</label>
                  <input type="number" name="guards_night" value={formData.guards_night} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
              </div>
            )}
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700">Požadovaný počet směn / měsíc (orientační)</label>
             <input type="number" name="monthly_target" value={formData.monthly_target} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <button type="button" onClick={onClose} className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
              Zrušit
            </button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Uložit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsModal;
