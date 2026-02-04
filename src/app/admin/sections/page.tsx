'use client';

import { useState, useEffect } from 'react';
import { Save, Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

interface Section {
  id: number;
  section_key: string;
  title: string;
  content: string;
  order_index: number;
  is_active: boolean;
}

export default function SectionsManager() {
  const [sections, setSections] = useState<Section[]>([]);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSections();
  }, []);

  const fetchSections = async () => {
    try {
      const response = await fetch('/api/sections');
      const data = await response.json();
      console.log('Fetched sections:', data);
      setSections(data);
    } catch (error) {
      console.error('Error fetching sections:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (section: Section) => {
    try {
      const response = await fetch('/api/sections', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(section),
      });

      if (response.ok) {
        await fetchSections();
        setEditingSection(null);
        
        // Trigger real-time update across all clients
        const event = new CustomEvent('portfolio-updated', { 
          detail: { type: 'section', data: section } 
        });
        window.dispatchEvent(event);
      }
    } catch (error) {
      console.error('Error saving section:', error);
    }
  };

  const handleCreate = async (section: Omit<Section, 'id'>) => {
    try {
      const response = await fetch('/api/sections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(section),
      });

      if (response.ok) {
        await fetchSections();
        setIsCreating(false);
      }
    } catch (error) {
      console.error('Error creating section:', error);
    }
  };

  const toggleActive = async (section: Section) => {
    const updatedSection = { ...section, is_active: !section.is_active };
    await handleSave(updatedSection);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading sections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Portfolio Sections ({sections.length} sections)
        </h3>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} className="mr-2" />
          Add Section
        </button>
      </div>

      {isCreating && (
        <SectionForm
          section={{
            id: 0,
            section_key: '',
            title: '',
            content: '',
            order_index: sections.length,
            is_active: true,
          }}
          onSave={handleCreate}
          onCancel={() => setIsCreating(false)}
          isNew={true}
        />
      )}

      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.id} className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border-2 border-gray-200 dark:border-gray-700">
            {editingSection?.id === section.id ? (
              <SectionForm
                section={editingSection}
                onSave={handleSave}
                onCancel={() => setEditingSection(null)}
              />
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {section.title}
                      </h4>
                      <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded">
                        {section.section_key}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        section.is_active 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {section.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                      {section.content}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => {
                        console.log('Edit button clicked for section:', section);
                        setEditingSection(section);
                      }}
                      className="p-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
                      title="Edit section"
                    >
                      <Edit2 size={16} />
                      <span className="text-sm">Edit</span>
                    </button>
                    <button
                      onClick={() => toggleActive(section)}
                      className="p-3 bg-gray-600 text-white hover:bg-gray-700 rounded-lg transition-colors"
                      title={section.is_active ? 'Deactivate' : 'Activate'}
                    >
                      {section.is_active ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {sections.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No sections found. Click "Add Section" to create your first section.</p>
        </div>
      )}
    </div>
  );
}

function SectionForm({ 
  section, 
  onSave, 
  onCancel, 
  isNew = false 
}: { 
  section: Section;
  onSave: (section: any) => void;
  onCancel: () => void;
  isNew?: boolean;
}) {
  const [formData, setFormData] = useState(section);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Section Key
          </label>
          <input
            type="text"
            value={formData.section_key}
            onChange={(e) => setFormData({ ...formData, section_key: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
            placeholder="e.g., hero, about, services"
            disabled={!isNew}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
            placeholder="Section title"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Content
        </label>
        <textarea
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
          placeholder="Section content (supports HTML)"
        />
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
