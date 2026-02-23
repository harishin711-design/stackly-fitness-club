import React from "react";
import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";


import Home from "./pages/Home";
import Membership from "./pages/Membership";
import Clubs from "./pages/Clubs";
import Classes from "./pages/Classes";
import Training from "./pages/Training";
import BlogList from "./pages/BlogList";
import BlogDetails from "./pages/BlogDetails";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="membership" element={<Membership />} />
        <Route path="clubs" element={<Clubs />} />
        <Route path="classes" element={<Classes />} />
        <Route path="training" element={<Training />} />

        <Route path="blog" element={<BlogList />} />
        <Route path="blog/:id" element={<BlogDetails />} />

        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}