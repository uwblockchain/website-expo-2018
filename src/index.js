import './css/index.scss';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './js/App';
import * as serviceWorker from './js/serviceWorker';

const root = createRoot(document.getElementById('root'));
root.render(<App />);

serviceWorker.unregister();
