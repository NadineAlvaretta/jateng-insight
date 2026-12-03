import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Category from './pages/Category';
import ArticleDetail from './pages/ArticleDetail';
import Regions from './pages/Regions';
import RegionDetail from './pages/RegionDetail';
import Search from './pages/Search';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="jelajah" element={<Explore />} />
          <Route path="kategori/:slug" element={<Category />} />
          <Route path="artikel/:slug" element={<ArticleDetail />} />
          <Route path="daerah" element={<Regions />} />
          <Route path="daerah/:slug" element={<RegionDetail />} />
          <Route path="pencarian" element={<Search />} />
          <Route path="tentang" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
