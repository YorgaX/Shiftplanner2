import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import SetupWizard from '../components/SetupWizard';
import { Plus, Printer, Trash2, Settings as SettingsIcon, LogOut, User, Edit } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Placeholders for now
import WorkerModal from '../components/WorkerModal';
import SettingsModal from '../components/SettingsModal';
import Calendar from '../components/Calendar';

const Dashboard = () => {
  const { logout, user } = useAuth();
  const [settings, setSettings] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showSetup, setShowSetup] = useState(false);
  const [showWorkerModal, setShowWorkerModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [editingWorker, setEditingWorker] = useState(null);

  const calendarRef = useRef(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [settingsRes, workersRes, shiftsRes] = await Promise.all([
        api.get('/settings'),
        api.get('/workers'),
        api.get('/shifts')
      ]);
      setSettings(settingsRes.data);
      setWorkers(workersRes.data);
      setShifts(shiftsRes.data);
      
      if (!settingsRes.data.setup_completed) {
        setShowSetup(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSetupComplete = () => {
    setShowSetup(false);
    fetchData();
  };

  const handleExportPDF = async () => {
    if (!calendarRef.current) return;
    const canvas = await html2canvas(calendarRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('l', 'mm', 'a4'); // Landscape
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('rozpis_smen.pdf');
  };

  const handleClearShifts = async () => {
    if (window.confirm('Opravdu chcete vymazat všechny vygenerované směny?')) {
      try {
        await api.delete('/shifts');
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleEditWorker = (worker) => {
    setEditingWorker(worker);
    setShowWorkerModal(true);
  };
  
  const handleAddWorker = () => {
    setEditingWorker(null);
    setShowWorkerModal(true);
  }

  if (loading) return <div className="p-8">Načítání...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header / Toolbar */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Plánovač Směn</h1>
        
        <div className="flex space-x-2">
          <button 
            onClick={handleAddWorker}
            className="flex items-center px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            <Plus size={18} className="mr-2" />
            Přidat strážného
          </button>
          
          <button 
            onClick={handleExportPDF}
            className="flex items-center px-3 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            <Printer size={18} className="mr-2" />
            Export PDF
          </button>
          
          <button 
            onClick={handleClearShifts}
            className="flex items-center px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            <Trash2 size={18} className="mr-2" />
            Vymazat směny
          </button>
          
          <button 
            onClick={() => setShowSettingsModal(true)}
            className="flex items-center px-3 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            <SettingsIcon size={18} className="mr-2" />
            Nastavení
          </button>
          
          <button 
            onClick={logout}
            className="flex items-center px-3 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 ml-4"
          >
            <LogOut size={18} className="mr-2" />
            Odhlásit
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 overflow-auto">
        <div ref={calendarRef} className="bg-white rounded shadow p-4 min-w-max">
          <Calendar 
            settings={settings}
            workers={workers}
            shifts={shifts}
            onShiftUpdate={fetchData}
            onEditWorker={handleEditWorker}
          />
        </div>
      </main>

      {showSetup && <SetupWizard onComplete={handleSetupComplete} />}
      
      {showWorkerModal && (
        <WorkerModal 
          worker={editingWorker} 
          onClose={() => setShowWorkerModal(false)}
          onSave={() => {
            setShowWorkerModal(false);
            fetchData();
          }}
        />
      )}

      {showSettingsModal && (
        <SettingsModal
          settings={settings}
          onClose={() => setShowSettingsModal(false)}
          onSave={() => {
            setShowSettingsModal(false);
            fetchData();
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
