import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import '../src/assets/style/main.scss';
import App from './App';
import { Provider } from 'react-redux';
import { StoreProvider } from "./bivo-microservice/storeProvider";
import store from './bivo-microservice';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <StoreProvider>
    <Provider store={store}>
      <BrowserRouter basename='/account-form/'>
        <App />
      </BrowserRouter>
    </Provider>
  </StoreProvider>
);