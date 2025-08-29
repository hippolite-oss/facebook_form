
import { Link } from 'react-router-dom';
import './inscrfacebook.css';


const InscriptionFacebook = () => {
  const jours = Array.from({ length: 31 }, (_, i) => i + 1);
  const mois = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];
  const annees = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

  return (
    <div className="contentf">
      <h1>Créer un compte</h1>
      <h3>C'est simple et rapide</h3>
      

      <form>
        <div className="input-group">
          <input type="text" placeholder="Prénom" name="prenom" required />
          <input type="text" placeholder="Nom de famille" name="nom" required />
        </div><br />
        <label htmlFor="">Date de naissance ?</label>

        <div className="input-group">
          <select name="jour" required>
            <option value="">Jour</option>
            {jours.map((j) => (
              <option key={j} value={j}>{j}</option>
            ))}
          </select>

          <select name="mois" required>
            <option value="">Mois</option>
            {mois.map((m, index) => (
              <option key={index + 1} value={index + 1}>{m}</option>
            ))}
          </select>

          <select name="annee" required>
            <option value="">Année</option>
            {annees.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <label htmlFor="">Genre ?</label>

        <div className="radio-group">
          <label>
            <input type="radio" name="genre" value="femme" required />
            Femme
          </label>
          <label>
            <input type="radio" name="genre" value="homme" />
            Homme
          </label>
          <label>
            <input type="radio" name="genre" value="personnalise" />
            Personnalisé
          </label>
        </div>

        <input type="email" placeholder="Email" name="email" required />
        <input type="password" placeholder="Mot de passe" name="password" required />

        <p>
          Les personnes qui utilisent notre service ont pu importer vos coordonnées sur Facebook.{' '}
          <a href="#">En savoir plus</a>
        </p>

        <p>
          En cliquant sur S'inscrire, vous acceptez nos{' '}
          <a href="#">Conditions générales</a>, notre <a href="#">Politique de confidentialité</a> et notre{' '}
          <a href="#">Politique d'utilisation des cookies</a>. Vous recevrez peut-être des notifications par SMS de notre part,
          et vous pouvez vous désabonner à tout moment.
        </p>
        <button type="submit">S'inscrire</button>
      </form>

      <p className="already-account">
        <Link to= '/connexion'>Vous avez déjà un compte ?</Link>
      </p>
    </div>

  );
};

export default InscriptionFacebook;
