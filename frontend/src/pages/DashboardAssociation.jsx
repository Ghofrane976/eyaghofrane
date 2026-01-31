import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const DashboardAssociation = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/association/dashboard', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (user?.role === 'association') fetchData();
  }, [user]);

  return (
    <div style={{ padding: '20px' }}>
      {data ? (
        <>
          <h2>Bienvenue, {data.nom} ! 🎉</h2>
          <p>Voici vos informations :</p>
          <ul>
            <li><strong>Email :</strong> {data.email}</li>
            <li><strong>Téléphone :</strong> {data.telephone}</li>
            <li><strong>Adresse :</strong> {data.adresse}</li>
            <li><strong>Responsable :</strong> {data.responsable}</li>
            <li><strong>Créée le :</strong> {new Date(data.created_at).toLocaleDateString()}</li>
          </ul>
        </>
      ) : (
        <p>Bienvenue sur votre dashboard !</p>
      )}
    </div>
  );
};

export default DashboardAssociation;
