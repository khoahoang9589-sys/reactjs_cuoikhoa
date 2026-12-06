import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { unstable_HistoryRouter as HistoryRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import 'react-toastify/dist/ReactToastify.css';
import './components/style.css';

import ErrorBoundary from './components/ErrorBoundary';
import Loading from './components/Loading';
import LoadingProvider from './context/LoadingContext';
import ThemeProvider from './context/ThemeContext';
import { store } from './redux/store';
import { history } from './routes/history';
import AppRoutes from './routes/routes';

window.bootstrap = bootstrap;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <LoadingProvider>
          <ErrorBoundary>
            <HistoryRouter history={history}>
              <Loading />
              <AppRoutes />
              <ToastContainer position="top-right" autoClose={3000} pauseOnHover />
            </HistoryRouter>
          </ErrorBoundary>
        </LoadingProvider>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
);
