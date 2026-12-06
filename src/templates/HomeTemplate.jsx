import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';

const HomeTemplate = () => {
  return (
    <div className="client-shell">
      <Header />
      <main className="client-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default HomeTemplate;
