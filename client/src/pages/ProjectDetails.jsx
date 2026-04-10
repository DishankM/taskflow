import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import TaskItem from '../components/tasks/TaskItem';
import CreateTaskModal from '../components/tasks/CreateTaskModal';
import Button from '../components/common/Button';
import { toast } from 'react-toastify';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const { 
    currentProject, 
    tasks, 
    fetchProject, 
    fetchTasks, 
    updateTask, 
    deleteTask,
    loading,
    setCurrentProject,
    setTasks
  } = useProject();

  useEffect(() => {
    // Reset state when navigating to a different project
    setCurrentProject(null);
    setTasks([]);
    
    // Validate project ID format
    if (!projectId || projectId.length !== 24) {
      setIsLoading(false);
      return;
    }
    
    loadProjectData();
  }, [projectId]);

  const loadProjectData = async () => {
    setIsLoading(true);
    await fetchProject(projectId);
    await fetchTasks(projectId);
    setIsLoading(false);
  };

  const handleUpdateTask = async (id, data) => {
    const result = await updateTask(id, data);
    if (result.success) {
      toast.success('Task updated');
    } else {
      toast.error(result.message);
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const result = await deleteTask(id);
      if (result.success) {
        toast.success('Task deleted');
      } else {
        toast.error(result.message);
      }
    }
  };

  const tasksByStatus = {
    Todo: tasks.filter(t => t.status === 'Todo'),
    'In Progress': tasks.filter(t => t.status === 'In Progress'),
    Done: tasks.filter(t => t.status === 'Done')
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-xl font-semibold text-gray-900">Project not found</h2>
        <Link to="/" className="mt-4 text-primary-600 hover:text-primary-500">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-700 flex items-center mb-4">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{currentProject.title}</h1>
            {currentProject.description && (
              <p className="text-gray-500 mt-1">{currentProject.description}</p>
            )}
          </div>
          <Button onClick={() => setShowModal(true)}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Task
          </Button>
        </div>
      </div>

      {/* Task Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-500">Total Tasks</p>
          <p className="text-2xl font-bold text-gray-900">{tasks.length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-500">In Progress</p>
          <p className="text-2xl font-bold text-amber-600">{tasksByStatus['In Progress'].length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-500">Completed</p>
          <p className="text-2xl font-bold text-emerald-600">{tasksByStatus['Done'].length}</p>
        </div>
      </div>

      {/* Task Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Todo', 'In Progress', 'Done'].map((status) => (
          <div key={status} className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{status}</h3>
              <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                {tasksByStatus[status].length}
              </span>
            </div>
            
            <div className="space-y-3">
              {tasksByStatus[status].length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No tasks
                </p>
              ) : (
                tasksByStatus[status].map((task) => (
                  <TaskItem
                    key={task._id}
                    task={task}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                  />
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      <CreateTaskModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        projectId={projectId}
      />
    </div>
  );
};

export default ProjectDetails;
