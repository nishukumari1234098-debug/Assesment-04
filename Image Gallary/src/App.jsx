import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import ImageDetails from "./pages/ImageDetails";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

import AuthGuard from "./components/AuthGuard";

function App() {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route path="gallery" element={<Gallery />} />

        <Route path="image/:id" element={<ImageDetails />} />

        <Route
          path="favorites"
          element={
            <AuthGuard>
              <Favorites />
            </AuthGuard>
          }
        />

      </Route>

      <Route path="/login" element={<Login />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;