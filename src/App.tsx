import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Pages from './pages/admin/Pages';
import Category from './pages/Category';
import DynamicPage from './pages/DynamicPage';
import Article from './pages/Article';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import Contact from './pages/Contact';
import ContentResolver from './pages/ContentResolver';
import { SyncProvider } from './services/SyncContext';

// Admin Pages
import Login from './pages/admin/Login';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Posts from './pages/admin/Posts';
import Categories from './pages/admin/Categories';
import Ads from './pages/admin/Ads';
import Users from './pages/admin/Users';
import Media from './pages/admin/Media';
import Settings from './pages/admin/Settings';

export default function App() {
  return (
    <SyncProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<About />} />
          <Route path="politica-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="termos-de-uso" element={<TermsOfUse />} />
          <Route path="contato" element={<Contact />} />
          <Route path=":slug" element={<ContentResolver />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="posts" element={<Posts />} />
          <Route path="categories" element={<Categories />} />
          <Route path="pages" element={<Pages />} />
          <Route path="ads" element={<Ads />} />
          <Route path="users" element={<Users />} />
          <Route path="media" element={<Media />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </SyncProvider>
  );
}
