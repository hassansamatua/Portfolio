'use client';

import { useState, useEffect } from 'react';
import { Save, Plus, Edit2, Trash2, Eye, EyeOff, Star } from 'lucide-react';

interface Skill {
  id: number;
  name: string;
  category: string;
  proficiency_level: number;
  icon: string;
  order_index: number;
  is_active: boolean;
}

export default function SkillsManager() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await fetch('/api/portfolio');
      const data = await response.json();
      setSkills(data.skills || []);
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (skill: Skill) => {
    try {
      const response = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'skill', data: skill }),
      });

      if (response.ok) {
        await fetchSkills();
        setEditingSkill(null);
        
        // Trigger real-time update
        const event = new CustomEvent('portfolio-updated', { 
          detail: { type: 'skill', data: skill } 
        });
        window.dispatchEvent(event);
      }
    } catch (error) {
      console.error('Error saving skill:', error);
    }
  };

  const handleCreate = async (skill: Omit<Skill, 'id'>) => {
    try {
      const response = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'skill', data: skill }),
      });

      if (response.ok) {
        await fetchSkills();
        setIsCreating(false);
        
        // Trigger real-time update
        const event = new CustomEvent('portfolio-updated', { 
          detail: { type: 'skill', data: skill } 
        });
        window.dispatchEvent(event);
      }
    } catch (error) {
      console.error('Error creating skill:', error);
    }
  };

  const toggleActive = async (skill: Skill) => {
    const updatedSkill = { ...skill, is_active: !skill.is_active };
    await handleSave(updatedSkill);
  };

  const getSkillsByCategory = () => {
    const categories = ['Frontend Development', 'Backend Development', 'Design Tools', 'Other Skills'];
    return categories.map(category => ({
      category,
      skills: skills.filter(skill => skill.category === category)
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading skills...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Skills ({skills.length} skills)
        </h3>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} className="mr-2" />
          Add Skill
        </button>
      </div>

      {isCreating && (
        <SkillForm
          skill={{
            id: 0,
            name: '',
            category: 'Frontend Development',
            proficiency_level: 50,
            icon: 'code',
            order_index: skills.length,
            is_active: true,
          }}
          onSave={handleCreate}
          onCancel={() => setIsCreating(false)}
          isNew={true}
        />
      )}

      <div className="space-y-6">
        {getSkillsByCategory().map(({ category, skills: categorySkills }) => (
          <div key={category} className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {category} ({categorySkills.length})
            </h4>
            
            {categorySkills.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No skills in this category yet.
              </p>
            ) : (
              <div className="space-y-3">
                {categorySkills.map((skill) => (
                  <div key={skill.id} className="border-2 border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    {editingSkill?.id === skill.id ? (
                      <SkillForm
                        skill={editingSkill}
                        onSave={handleSave}
                        onCancel={() => setEditingSkill(null)}
                      />
                    ) : (
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-2">
                            <h5 className="font-semibold text-gray-900 dark:text-white">
                              {skill.name}
                            </h5>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              skill.is_active 
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                            }`}>
                              {skill.is_active ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                                    style={{ width: `${skill.proficiency_level}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                  {skill.proficiency_level}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          <button
                            onClick={() => setEditingSkill(skill)}
                            className="p-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
                            title="Edit skill"
                          >
                            <Edit2 size={16} />
                            <span className="text-sm">Edit</span>
                          </button>
                          <button
                            onClick={() => toggleActive(skill)}
                            className="p-3 bg-gray-600 text-white hover:bg-gray-700 rounded-lg transition-colors"
                            title={skill.is_active ? 'Deactivate' : 'Activate'}
                          >
                            {skill.is_active ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {skills.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No skills found. Click "Add Skill" to create your first skill.</p>
        </div>
      )}
    </div>
  );
}

function SkillForm({ 
  skill, 
  onSave, 
  onCancel, 
  isNew = false 
}: { 
  skill: Skill;
  onSave: (skill: any) => void;
  onCancel: () => void;
  isNew?: boolean;
}) {
  const [formData, setFormData] = useState(skill);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const categories = ['Frontend Development', 'Backend Development', 'Design Tools', 'Other Skills'];
  const icons = ['code', 'server', 'palette', 'database', 'git-branch', 'package', 'cloud', 'api'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border-2 border-blue-200 dark:border-blue-800 rounded-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Skill Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
            placeholder="e.g., React"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Proficiency Level ({formData.proficiency_level}%)
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={formData.proficiency_level}
            onChange={(e) => setFormData({ ...formData, proficiency_level: parseInt(e.target.value) })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Beginner</span>
            <span>Expert</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Icon
          </label>
          <select
            value={formData.icon}
            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
          >
            {icons.map(icon => (
              <option key={icon} value={icon}>{icon}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
