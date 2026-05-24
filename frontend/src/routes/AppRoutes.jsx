import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Projects from '../pages/Projects';
import Tasks from '../pages/Tasks';
import CreateTask from '../pages/CreateTask';
import EditTask from '../pages/EditTask';
import Users from '../pages/Users';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/tasks/create" element={<CreateTask />} />
      <Route path="/tasks/edit/:id" element={<EditTask />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  );
}
