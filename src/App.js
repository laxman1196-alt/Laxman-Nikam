
import logo from './logo.svg';
import './App.css';

import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">

      {/* Header Component */}
      <Header />

      <main>
        <header className="App-header">

          <img src={logo} className="App-logo" alt="logo" />

          <p>
            How are you Man?
          </p>

          <a
            className="App-link"
            href="http://techstrota.tech/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Laxman Nikam
          </a>

        </header>
      </main>

      {/* Footer Component */}
      <Footer />

    </div>
  );
}

export default App;
