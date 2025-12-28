import { useState, useEffect } from 'react';
import api from '../utils/api';

const WorkerModal = ({ worker, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    contract_type: 'HPP', // HPP, DPP, DPČ
    min_monthly_fund: 160,
    shift_preferences: '',
    relationship_preferences: ''
  });

  useEffect(() => {
    if (worker) {
      setFormData({
        first_name: worker.first_name || '',
        last_name: worker.last_name || '',
        email: worker.email || '',
        phone: worker.phone || '',
        contract_type: worker.contract_type || 'HPP',
        min_monthly_fund: worker.min_monthly_fund || 160,
        shift_preferences: worker.shift_preferences || '',
        relationship_preferences: worker.relationship_preferences || ''
      });
    }
  }, [worker]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (worker) {
        await api.put(`/workers/${worker.id}`, formData);
      } else {
        await api.post('/workers', formData);
      }
      onSave();
    } catch (err) {
      console.error(err);
      alert('Chyba při ukládání');
    }
  };

  const handleDelete = async () => {
    if (confirm('Opravdu chcete smazat tohoto pracovníka?')) {
        try {
            await api.delete(`/workers/${worker.id}`);
            onSave();
        } catch (err) {
            console.error(err);
            alert('Chyba při mazání');
        }
    }
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-[600px] max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">{worker ? 'Upravit pracovníka' : 'Přidat pracovníka'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Jméno</label>
              <input name="first_name" value={formData.first_name} onChange={handleChange} required className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Příjmení</label>
              <input name="last_name" value={formData.last_name} onChange={handleChange} required className="w-full border p-2 rounded" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Telefon</label>
              <input name="phone" value={formData.phone} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Typ smlouvy</label>
              <select name="contract_type" value={formData.contract_type} onChange={handleChange} className="w-full border p-2 rounded">
                <option value="HPP">HPP</option>
                <option value="DPP">DPP</option>
                <option value="DPČ">DPČ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Min. měsíční fond (h)</label>
              <input name="min_monthly_fund" type="number" value={formData.min_monthly_fund} onChange={handleChange} className="w-full border p-2 rounded" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Směnové preference</label>
            <textarea name="shift_preferences" value={formData.shift_preferences} onChange={handleChange} className="w-full border p-2 rounded" rows="2" placeholder="Např. nemůže noční..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Vztahové preference</label>
            <textarea name="relationship_preferences" value={formData.relationship_preferences} onChange={handleChange} className="w-full border p-2 rounded" rows="2" placeholder="Např. nechce sloužit s..." />
          </div>

          <div className="flex justify-between pt-4">
            {worker && (
                 <button type="button" onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                    Smazat
                 </button>
            )}
            <div className="flex space-x-2 ml-auto">
                <button type="button" onClick={onClose} className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
                Zrušit
                </button>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Uložit
                </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WorkerModal;
