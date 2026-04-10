import React, { createContext, useState, useContext } from 'react';
import { projectAPI, taskAPI } from '../services/api';

const ProjectContext = createContext(null);

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all projects
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectAPI.getAll();
      setProjects(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  // Fetch single project
  const fetchProject = async (id) => {
    try {
      setLoading(true);
      console.log('Fetching project with ID:', id);
      const response = await projectAPI.getOne(id);
      console.log('Project fetched successfully:', response.data.data);
      setCurrentProject(response.data.data);
      setError(null);
      return response.data.data;
    } catch (err) {
      console.error('Error fetching project:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Failed to fetch project');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Create project
  const createProject = async (data) => {
    try {
      setLoading(true);
      const response = await projectAPI.create(data);
      setProjects([response.data.data, ...projects]);
      setError(null);
      return { success: true, data: response.data.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create project';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Update project
  const updateProject = async (id, data) => {
    try {
      setLoading(true);
      const response = await projectAPI.update(id, data);
      setProjects(projects.map(p => p._id === id ? response.data.data : p));
      if (currentProject?._id === id) {
        setCurrentProject(response.data.data);
      }
      setError(null);
      return { success: true, data: response.data.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update project';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Delete project
  const deleteProject = async (id) => {
    try {
      setLoading(true);
      await projectAPI.delete(id);
      setProjects(projects.filter(p => p._id !== id));
      if (currentProject?._id === id) {
        setCurrentProject(null);
      }
      setError(null);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete project';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Fetch tasks for a project
  const fetchTasks = async (projectId) => {
    try {
      setLoading(true);
      const response = await taskAPI.getByProject(projectId);
      setTasks(response.data.data);
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Create task
  const createTask = async (data) => {
    try {
      setLoading(true);
      const response = await taskAPI.create(data);
      setTasks([response.data.data, ...tasks]);
      setError(null);
      return { success: true, data: response.data.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Update task
  const updateTask = async (id, data) => {
    try {
      setLoading(true);
      const response = await taskAPI.update(id, data);
      setTasks(tasks.map(t => t._id === id ? response.data.data : t));
      setError(null);
      return { success: true, data: response.data.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update task';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      setLoading(true);
      await taskAPI.delete(id);
      setTasks(tasks.filter(t => t._id !== id));
      setError(null);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete task';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // Fetch stats
  const fetchStats = async () => {
    try {
      const response = await projectAPI.getStats();
      setStats(response.data.data);
      return response.data.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stats');
      return null;
    }
  };

  const value = {
    projects,
    currentProject,
    tasks,
    stats,
    loading,
    error,
    fetchProjects,
    fetchProject,
    createProject,
    updateProject,
    deleteProject,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    fetchStats,
    setCurrentProject,
    setTasks
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};
