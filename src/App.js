import './App.css';
import Banner from './components/Banner';
import Cart from './components/Cart';

const App = () => {
  return (
    <div>
      <Banner /> {/* Utilisation du composant Banner importé */}
      <Cart />   {/* Utilisation du composant Cart importé */}
    </div>
  );
}

export default App;
