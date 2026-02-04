'use client';

import { useState, useEffect } from 'react';
import { Save, Plus, Edit2, Trash2, Eye, EyeOff, Briefcase, Calendar } from 'lucide-react';

interface Experience {
  id: number;
  company: string;
  position: string;
  description: string;
  start_date: string;
  end_date: string;
  current_job: boolean;
  order_index: number;
  is_active: boolean;
}

export default function ExperienceManager() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    try {
      const response = await fetch('/api/portfolio');
      const data = await response.json();
      setExperience(data.experience || []);
    } catch (error) {
      console.error('Error fetching experience:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (exp: Experience) => {
    try {
      const response = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'experience', data: exp }),
      });

      if (response.ok) {
        await fetchExperience();
        setEditingExperience(null);
        
        // Trigger real-time update
        const event = new CustomEvent('portfolio-updated', { 
          detail: { type: 'experience', data: exp } 
        });
        window.dispatchEvent(event);
      }
    } catch (error) {
      console.error('Error saving experience:', error);
    }
  };

  const handleCreate = async (exp: Omit<Experience, 'id'>) => {
    try {
      const response = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'experience', data: exp }),
      });

      if (response.ok) {
        await fetchExperience();
        setIsCreating(false);
        
        // Trigger real-time update
        const event = new CustomEvent('portfolio-updated', { 
          detail: { type: 'experience', data: exp } 
        });
        window.dispatchEvent(event);
      }
    } catch (error) {
      console.error('Error creating experience:', error);
    }
  };

  const toggleActive = async (exp: Experience) => {
    const updatedExp = { ...exp, is_active: !exp.is_active };
    await handleSave(updatedExp);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Present';
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Work Experience ({experience.length} positions)
        </h3>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} className="mr-2" />
          Add Experience
        </button>
      </div>

      {isCreating && (
        <ExperienceForm
          experience={{
            id: 0,
            company: '',
            position: '',
            description: '',
            start_date: '',
            end_date: '',
            current_job: false,
            order_index: experience.length,
            is_active: true,
          }}
          onSave={handleCreate}
          onCancel={() => setIsCreating(false)}
          isNew={true}
        />
      )}

      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id} className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border-2 border-gray-200 dark:border-gray-700">
            {editingExperience?.id === exp.id ? (
              <ExperienceForm
                experience={editingExperience}
                onSave={handleSave}
                onCancel={() => setEditingExperience(null)}
              />
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {exp.position}
                      </h4>
                      {exp.current_job && (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full">
                          Current
                        </span>
                      )}
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        exp.is_active 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {exp.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-3">
                      <Briefcase size={16} />
                      <span className="font-medium">{exp.company}</span>
                      <span className="text-gray-400">•</span>
                      <Calendar size={16} />
                      <span>{formatDate(exp.start_date)} - {formatDate(exp.end_date)}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => setEditingExperience(exp)}
                      className="p-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
                      title="Edit experience"
                    >
                      <Edit2 size={16} />
                      <span className="text-sm">Edit</span>
                    </button>
                    <button
                      onClick={() => toggleActive(exp)}
                      className="p-3 bg-gray-600 text-white hover:bg-gray-700 rounded-lg transition-colors"
                      title={exp.is_active ? 'Deactivate' : 'Activate'}
                    >
                      {exp.is_active ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {experience.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No experience found. Click "Add Experience" to add your work history.</p>
        </div>
      )}
    </div>
  );
}

function ExperienceForm({ 
  experience, 
  onSave, 
  onCancel, 
  isNew = false 
}: { 
  experience: Experience;
  onSave: (experience: any) => void;
  onCancel: () => void;
  isNew?: boolean;
}) {
  const [formData, setFormData] = useState(experience);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border-2 border-blue-200 dark:border-blue-800 rounded-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Position
          </label>
          <input
            type="text"
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
            placeholder="e.g., Senior Full Stack Developer"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Company
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
            placeholder="e.g., Tech Solutions Inc."
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
          placeholder="Describe your responsibilities and achievements..."
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Start Date
          </label>
          <input
            type="date"
            value={formData.start_date}
            onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            End Date
          </label>
          <input
            type="date"
            value={formData.end_date}
            onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
            disabled={formData.current_job}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="current_job"
            checked={formData.current_job}
            onChange={(e) => {
              setFormData({ 
                ...formData, 
                current_job: e.target.checked,
                end_date: e.target.checked ? '' : formData.end_date
              });
            }}
            className="mr-2"
          />
          <label htmlFor="current_job" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Currently Working Here
          </label>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Order Index
          </label>
          <input
            type="number"
            value={formData.order_index}
            onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
          />
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="is_active"
            checked={formData.is_active}
            onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
            className="mr-2"
          />
          <label htmlFor="is_active" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Active
          </label>
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
        >
          <Save size={16} className="mr-2" />
          {isNew ? 'Create' : 'Save'}
        </button>
      </div>
    </form>
  );
}
