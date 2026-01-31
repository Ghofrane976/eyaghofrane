import { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2'; // ✅ Pop-ups sympa

const HomePage = () => {
  // 🔹 États formulaire
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nom_association: '',
    email: '',
    telephone: '',
    adresse: '',
    responsable: '',
    doc_statut: null,
    doc_autorisation: null,
    doc_registre: null,
    doc_cin: null
  });
  const [loading, setLoading] = useState(false);

  // 🔹 États associations publiques
  const [associations, setAssociations] = useState([]);
  const [loadingAssoc, setLoadingAssoc] = useState(true);

  // 🔹 Récupérer associations publiques
  useEffect(() => {
    const fetchAssociations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/associations/public'); // route publique
        setAssociations(res.data);
      } catch (err) {
        console.error('Erreur récupération associations:', err);
      } finally {
        setLoadingAssoc(false);
      }
    };
    fetchAssociations();
  }, []);

  // 🔹 Formulaire changement
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // 🔹 Soumettre formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) data.append(key, formData[key]);
      });

      const res = await axios.post('http://localhost:5000/demandes', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      Swal.fire({
        icon: 'success',
        title: 'Succès',
        text: res.data.message,
        timer: 2500,
        showConfirmButton: false
      });

      setFormData({
        nom_association: '',
        email: '',
        telephone: '',
        adresse: '',
        responsable: '',
        doc_statut: null,
        doc_autorisation: null,
        doc_registre: null,
        doc_cin: null
      });
      setShowForm(false);

    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: err.response?.data?.message || 'Erreur serveur',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Bienvenue sur le portail des associations</h1>

      {/* 🔹 Bouton afficher/masquer formulaire */}
      <button
        onClick={() => setShowForm(!showForm)}
        style={{
          padding: '10px 20px',
          marginBottom: '20px',
          backgroundColor: '#ffcc00',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        {showForm ? 'Annuler' : 'Ajouter une demande'}
      </button>

      {/* 🔹 Formulaire */}
      {showForm && (
        <form onSubmit={handleSubmit} style={{ maxWidth: '600px', marginTop: '20px' }}>
          <input type="text" name="nom_association" placeholder="Nom association" value={formData.nom_association} onChange={handleChange} required style={inputStyle} />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={inputStyle} />
          <input type="text" name="telephone" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} required style={inputStyle} />
          <textarea name="adresse" placeholder="Adresse" value={formData.adresse} onChange={handleChange} required style={inputStyle} />
          <input type="text" name="responsable" placeholder="Responsable" value={formData.responsable} onChange={handleChange} required style={inputStyle} />

          <label>Document Statut:</label>
          <input type="file" name="doc_statut" onChange={handleChange} required style={inputStyle} />
          <label>Document Autorisation:</label>
          <input type="file" name="doc_autorisation" onChange={handleChange} required style={inputStyle} />
          <label>Document Registre:</label>
          <input type="file" name="doc_registre" onChange={handleChange} required style={inputStyle} />
          <label>Document CIN:</label>
          <input type="file" name="doc_cin" onChange={handleChange} required style={inputStyle} />

          <button type="submit" disabled={loading} style={submitBtnStyle}>
            {loading ? 'Envoi...' : 'Envoyer la demande'}
          </button>
        </form>
      )}

      {/* 🔹 Affichage associations */}
      <h2>Associations publiques</h2>
      {loadingAssoc ? (
        <p>Chargement des associations...</p>
      ) : (
        <div style={gridStyle}>
          {associations.map((assoc) => (
            <div key={assoc.id} style={cardStyle}>
              <h3>{assoc.nom}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// 🔹 Styles
const inputStyle = { width: '100%', marginBottom: '10px', padding: '8px' };
const submitBtnStyle = { padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' };
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' };
const cardStyle = { border: '1px solid #ccc', borderRadius: '8px', padding: '20px', textAlign: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', backgroundColor: '#fff' };

export default HomePage;
