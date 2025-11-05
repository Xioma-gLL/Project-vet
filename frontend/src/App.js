import React, { useState, useEffect } from 'react';
import { Home, PawPrint, List, Plus, Edit2, Trash2, X, Search } from 'lucide-react';

const API_URL = 'http://localhost:8000/api';

function App() {
  const [view, setView] = useState('home');
  const [razas, setRazas] = useState([]);
  const [mascotas, setMascotas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [showRazaModal, setShowRazaModal] = useState(false);
  const [showMascotaModal, setShowMascotaModal] = useState(false);
  const [editingRaza, setEditingRaza] = useState(null);
  const [editingMascota, setEditingMascota] = useState(null);

  const [razaForm, setRazaForm] = useState({
    nombre: '',
    origen: '',
    descripcion: '',
    imagen: null
  });

  const [mascotaForm, setMascotaForm] = useState({
    nombre: '',
    tipo: 'perro',
    edad: '',
    precio: '',
    raza: '',
    imagen: null
  });

  useEffect(() => {
    if (view === 'razas') {
      fetchRazas();
    } else if (view === 'mascotas') {
      fetchMascotas();
      fetchRazas();
    }
  }, [view]);

  const fetchRazas = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/razas/`);
      const data = await response.json();
      setRazas(data);
      setError('');
    } catch (err) {
      setError('Error al cargar razas. Verifica que el backend esté corriendo.');
    }
    setLoading(false);
  };

  const fetchMascotas = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/mascotas/`);
      const data = await response.json();
      setMascotas(data);
      setError('');
    } catch (err) {
      setError('Error al cargar mascotas. Verifica que el backend esté corriendo.');
    }
    setLoading(false);
  };

  const handleRazaSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('nombre', razaForm.nombre);
    formData.append('origen', razaForm.origen);
    formData.append('descripcion', razaForm.descripcion);
    if (razaForm.imagen) {
      formData.append('imagen', razaForm.imagen);
    }

    try {
      const url = editingRaza ? `${API_URL}/razas/${editingRaza.id}/` : `${API_URL}/razas/`;
      const method = editingRaza ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        body: formData
      });

      if (response.ok) {
        setSuccess(editingRaza ? 'Raza actualizada exitosamente' : 'Raza creada exitosamente');
        setShowRazaModal(false);
        setRazaForm({ nombre: '', origen: '', descripcion: '', imagen: null });
        setEditingRaza(null);
        fetchRazas();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Error al guardar la raza');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    }
    setLoading(false);
  };

  const handleMascotaSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('nombre', mascotaForm.nombre);
    formData.append('tipo', mascotaForm.tipo);
    formData.append('edad', mascotaForm.edad);
    formData.append('precio', mascotaForm.precio);
    formData.append('raza', mascotaForm.raza);
    if (mascotaForm.imagen) {
      formData.append('imagen', mascotaForm.imagen);
    }

    try {
      const url = editingMascota ? `${API_URL}/mascotas/${editingMascota.id}/` : `${API_URL}/mascotas/`;
      const method = editingMascota ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        body: formData
      });

      if (response.ok) {
        setSuccess(editingMascota ? 'Mascota actualizada exitosamente' : 'Mascota registrada exitosamente');
        setShowMascotaModal(false);
        setMascotaForm({ nombre: '', tipo: 'perro', edad: '', precio: '', raza: '', imagen: null });
        setEditingMascota(null);
        fetchMascotas();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Error al guardar la mascota');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    }
    setLoading(false);
  };

  const deleteRaza = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta raza?')) {
      try {
        await fetch(`${API_URL}/razas/${id}/`, { method: 'DELETE' });
        setSuccess('Raza eliminada exitosamente');
        fetchRazas();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Error al eliminar la raza');
      }
    }
  };

  const deleteMascota = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta mascota?')) {
      try {
        await fetch(`${API_URL}/mascotas/${id}/`, { method: 'DELETE' });
        setSuccess('Mascota eliminada exitosamente');
        fetchMascotas();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Error al eliminar la mascota');
      }
    }
  };

  const openEditRaza = (raza) => {
    setEditingRaza(raza);
    setRazaForm({
      nombre: raza.nombre,
      origen: raza.origen,
      descripcion: raza.descripcion || '',
      imagen: null
    });
    setShowRazaModal(true);
  };

  const openEditMascota = (mascota) => {
    setEditingMascota(mascota);
    setMascotaForm({
      nombre: mascota.nombre,
      tipo: mascota.tipo,
      edad: mascota.edad.toString(),
      precio: mascota.precio,
      raza: mascota.raza.toString(),
      imagen: null
    });
    setShowMascotaModal(true);
  };

  const filteredRazas = razas.filter(r => 
    r.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.origen.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMascotas = mascotas.filter(m => 
    m.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.tipo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <PawPrint className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-800">Tienda de Mascotas</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setView('home')}
                className={`px-4 py-2 rounded-lg transition ${view === 'home' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Home className="inline h-5 w-5 mr-1" />
                Inicio
              </button>
              <button
                onClick={() => setView('razas')}
                className={`px-4 py-2 rounded-lg transition ${view === 'razas' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <List className="inline h-5 w-5 mr-1" />
                Razas
              </button>
              <button
                onClick={() => setView('mascotas')}
                className={`px-4 py-2 rounded-lg transition ${view === 'mascotas' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <PawPrint className="inline h-5 w-5 mr-1" />
                Mascotas
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        
        {success && (
          <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {success}
          </div>
        )}

        {view === 'home' && (
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Bienvenido a Tienda de Mascotas</h1>
            <p className="text-xl text-gray-600 mb-8">Sistema de gestión de mascotas y razas</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
                <List className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Gestión de Razas</h2>
                <p className="text-gray-600 mb-4">Administra las razas disponibles en la tienda</p>
                <button
                  onClick={() => setView('razas')}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Ver Razas
                </button>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
                <PawPrint className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Gestión de Mascotas</h2>
                <p className="text-gray-600 mb-4">Administra el inventario de mascotas</p>
                <button
                  onClick={() => setView('mascotas')}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Ver Mascotas
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'razas' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Gestión de Razas</h2>
              <button
                onClick={() => {
                  setEditingRaza(null);
                  setRazaForm({ nombre: '', origen: '', descripcion: '', imagen: null });
                  setShowRazaModal(true);
                }}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Nueva Raza
              </button>
            </div>

            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar razas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRazas.map(raza => (
                  <div key={raza.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                    {raza.imagen && (
                      <img src={raza.imagen} alt={raza.nombre} className="w-full h-48 object-cover" />
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{raza.nombre}</h3>
                      <p className="text-gray-600 mb-2"><strong>Origen:</strong> {raza.origen}</p>
                      {raza.descripcion && (
                        <p className="text-gray-600 mb-4 text-sm">{raza.descripcion}</p>
                      )}
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openEditRaza(raza)}
                          className="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition flex items-center justify-center"
                        >
                          <Edit2 className="h-4 w-4 mr-1" />
                          Editar
                        </button>
                        <button
                          onClick={() => deleteRaza(raza.id)}
                          className="flex-1 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition flex items-center justify-center"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'mascotas' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Gestión de Mascotas</h2>
              <button
                onClick={() => {
                  setEditingMascota(null);
                  setMascotaForm({ nombre: '', tipo: 'perro', edad: '', precio: '', raza: '', imagen: null });
                  setShowMascotaModal(true);
                }}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Nueva Mascota
              </button>
            </div>

            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar mascotas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMascotas.map(mascota => (
                  <div key={mascota.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                    {mascota.imagen && (
                      <img src={mascota.imagen} alt={mascota.nombre} className="w-full h-48 object-cover" />
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{mascota.nombre}</h3>
                      <p className="text-gray-600 mb-1"><strong>Tipo:</strong> {mascota.tipo}</p>
                      <p className="text-gray-600 mb-1"><strong>Edad:</strong> {mascota.edad} meses</p>
                      <p className="text-gray-600 mb-1"><strong>Raza:</strong> {mascota.raza_detalle?.nombre || 'N/A'}</p>
                      <p className="text-green-600 font-bold text-lg mb-4">S/ {mascota.precio}</p>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openEditMascota(mascota)}
                          className="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition flex items-center justify-center"
                        >
                          <Edit2 className="h-4 w-4 mr-1" />
                          Editar
                        </button>
                        <button
                          onClick={() => deleteMascota(mascota.id)}
                          className="flex-1 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition flex items-center justify-center"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {showRazaModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{editingRaza ? 'Editar Raza' : 'Nueva Raza'}</h3>
              <button onClick={() => setShowRazaModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleRazaSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Nombre *</label>
                <input
                  type="text"
                  required
                  value={razaForm.nombre}
                  onChange={(e) => setRazaForm({...razaForm, nombre: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Origen *</label>
                <input
                  type="text"
                  required
                  value={razaForm.origen}
                  onChange={(e) => setRazaForm({...razaForm, origen: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Descripción</label>
                <textarea
                  value={razaForm.descripcion}
                  onChange={(e) => setRazaForm({...razaForm, descripcion: e.target.value})}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Imagen</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setRazaForm({...razaForm, imagen: e.target.files[0]})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:bg-gray-400"
                >
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowRazaModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showMascotaModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{editingMascota ? 'Editar Mascota' : 'Nueva Mascota'}</h3>
              <button onClick={() => setShowMascotaModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleMascotaSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Nombre *</label>
                <input
                  type="text"
                  required
                  value={mascotaForm.nombre}
                  onChange={(e) => setMascotaForm({...mascotaForm, nombre: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Tipo *</label>
                <select
                  required
                  value={mascotaForm.tipo}
                  onChange={(e) => setMascotaForm({...mascotaForm, tipo: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="perro">Perro</option>
                  <option value="gato">Gato</option>
                  <option value="ave">Ave</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Edad (meses) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={mascotaForm.edad}
                  onChange={(e) => setMascotaForm({...mascotaForm, edad: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Precio (S/) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={mascotaForm.precio}
                  onChange={(e) => setMascotaForm({...mascotaForm, precio: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Raza *</label>
                <select
                  required
                  value={mascotaForm.raza}
                  onChange={(e) => setMascotaForm({...mascotaForm, raza: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Seleccione una raza</option>
                  {razas.map(raza => (
                    <option key={raza.id} value={raza.id}>{raza.nombre}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Imagen</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setMascotaForm({...mascotaForm, imagen: e.target.files[0]})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:bg-gray-400"
                >
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowMascotaModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;