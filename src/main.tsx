import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { GetStarted } from "./pages/GetStarted";
import * as Learn from "./pages/Learn";
import * as Company from "./pages/Company";
import { countries } from "./data/content";
import "./index.css";

const preview = import.meta.env.MODE === "preview";
const short = (p: string) => p.slice(1).replace(/\//g, "--") || "home";

/** The preview build has no server, so the address shows #programmes--skills instead of /programmes/skills. */
function PreviewHash() {
  const { pathname } = useLocation();
  useEffect(() => { try { history.replaceState(null, "", `#${short(pathname)}`); } catch { /* not allowed in some frames */ } }, [pathname]);
  return null;
}

const routes = (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="how-it-works" element={<Company.HowItWorks />} />
      <Route path="programmes" element={<Learn.Programmes />} />
      <Route path="programmes/:slug" element={<Learn.ProgrammePage />} />
      <Route path="mentors" element={<Learn.Mentors />} />
      <Route path="countries" element={<Learn.Countries />} />
      <Route path="countries/:slug" element={<Learn.CountryPage />} />
      {countries.map((c) => <Route key={c.slug} path={c.slug} element={<Learn.CountryHome key={c.slug} country={c} />} />)}
      <Route path="leap" element={<Company.Leap />} />
      <Route path="parents" element={<Company.Parents />} />
      <Route path="stories" element={<Company.Stories />} />
      <Route path="about" element={<Company.About />} />
      <Route path="become-a-mentor" element={<Company.BecomeMentor />} />
      <Route path="resources" element={<Company.Resources />} />
      <Route path="resources/:slug" element={<Company.ArticlePage />} />
      <Route path="get-started" element={<GetStarted />} />
      <Route path="book" element={<Learn.Book />} />
      <Route path="*" element={<Company.NotFound />} />
    </Route>
  </Routes>
);

const from = location.hash.slice(1);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {preview ? <MemoryRouter initialEntries={[from && from !== "home" ? `/${from.replace(/--/g, "/")}` : "/"]}><PreviewHash />{routes}</MemoryRouter> : <BrowserRouter>{routes}</BrowserRouter>}
  </StrictMode>,
);
