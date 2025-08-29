
import { Link } from 'react-router-dom';
import './connexfacebook.css';
//import Presentation from '../components/Presentation';

const ConnexFacebook = () => {
  return (
    <div className="login-container">
      <div className="left-section">
        <h1 className="facebook-logo">facebook</h1>
        <h2 className="slogan">
          Avec Facebook, partagez et restez en contact avec votre entourage.
        </h2>
      </div>

      <div className="right-section">
        <div className="login-form-container">
          <form className="login-form">
            <input type="email" placeholder="Adresse e-mail ou numéro de téléphone" className="form-input" />
            <input type="password" placeholder="Mot de passe" className="form-input" />
            <button type="submit" className="login-button">Se connecter</button>
            <Link to=''> Mot de passe oublie?</Link>
            <div className="divider"></div>

            <Link to='/inscription'>
              <button className="create-account">
                Créer un nouveau compte
              </button>
            </Link>
          </form>

          <p className="create-page">
            <Link to=''>Créer une Page</Link> pour une célébrité, une marque ou une entreprise.
          </p>
        </div>
      </div> 
          
       {/*<Presentation  
        img = './src/assets/images/tata.jpg'
        nom = 'Tata'
        age = {50}
        description = 'Tata est une personne très aimable et pleine de sagesse. Elle adore partager ses histoires et ses recettes de cuisine avec toute la famille.'
      />*/}
    </div>
  );
};

export default ConnexFacebook;