import ReactDOM from 'react-dom/client'; // Import ReactDOM for rendering
import App from './components/App';

// Create React root using HTML element with id="root"
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render App component to the browser
root.render(
    <App />
);
