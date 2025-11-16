import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// ADD THESE IMPORTS
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from "./store/store";


// OPTIONAL: comment this if you don't use performance metrics
// import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

// If you don't need it, delete the line below or import the function first
// reportWebVitals();
