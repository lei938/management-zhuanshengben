import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Layout from './components/Layout';
import { Dashboard,Chapters,Practice,Exam,Wrong,Favorites,Stats,Plan,Bank,Settings } from './pages/Pages';
import { ensureDefaults } from './db';
import './style.css';
ensureDefaults().catch(console.error);
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter basename={import.meta.env.BASE_URL}><Routes><Route element={<Layout/>}><Route path="/" element={<Dashboard/>}/><Route path="/chapters" element={<Chapters/>}/><Route path="/practice/:chapterId" element={<Practice/>}/><Route path="/exam" element={<Exam/>}/><Route path="/wrong" element={<Wrong/>}/><Route path="/favorites" element={<Favorites/>}/><Route path="/stats" element={<Stats/>}/><Route path="/plan" element={<Plan/>}/><Route path="/bank" element={<Bank/>}/><Route path="/settings" element={<Settings/>}/><Route path="*" element={<Dashboard/>}/></Route></Routes></BrowserRouter></React.StrictMode>);
