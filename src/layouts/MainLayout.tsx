import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../App.css';

function MainLayout() {
    return (
        <div className="app-layout">
            <Navbar />
            <main className="app-main">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default MainLayout;