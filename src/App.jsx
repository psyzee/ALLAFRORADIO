import React, { Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Layout from "./components/Layout.jsx";
import PageSkeleton from "./components/PageSkeleton.jsx";

const Home = React.lazy(() => import("./pages/Home.jsx"));
const Programs = React.lazy(() => import("./pages/Programs.jsx"));
const About = React.lazy(() => import("./pages/About.jsx"));
const Projects = React.lazy(() => import("./pages/Projects.jsx"));
const Events = React.lazy(() => import("./pages/Events.jsx"));
const Team = React.lazy(() => import("./pages/Team.jsx"));
const Gallery = React.lazy(() => import("./pages/Gallery.jsx"));
const Contact = React.lazy(() => import("./pages/Contact.jsx"));
const FAQs = React.lazy(() => import("./pages/FAQs.jsx"));
const Blog = React.lazy(() => import("./pages/Blog.jsx"));

const PageTransitionWrapper = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -16 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <Layout>
      <PageTransitionWrapper>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/events" element={<Events />} />
            <Route path="/team" element={<Team />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contacts" element={<Contact />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/blogs" element={<Blog />} />
          </Routes>
        </Suspense>
      </PageTransitionWrapper>
    </Layout>
  );
};

export default App;
