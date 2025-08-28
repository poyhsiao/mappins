import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MapView from '@components/map/MapView';
import LocationEditor from '@components/editor/LocationEditor';
import BlogEditor from '@components/editor/BlogEditor';
import ProfilePage from '@components/profile/ProfilePage';
import SocialFeed from '@components/social/SocialFeed';
import ChatInterface from '@components/chat/ChatInterface';
import Header from '@components/layout/Header';
import Footer from '@components/layout/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<MapView />} />
          <Route path="/edit/location/:id" element={<LocationEditor />} />
          <Route path="/edit/blog/:id" element={<BlogEditor />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/feed" element={<SocialFeed />} />
          <Route path="/chat" element={<ChatInterface />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
