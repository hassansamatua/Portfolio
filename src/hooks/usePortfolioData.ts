import { useState, useEffect } from 'react';

interface Section {
  id: number;
  section_key: string;
  title: string;
  content: string;
  order_index: number;
  is_active: boolean;
}

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  project_url: string;
  github_url: string;
  image_url: string;
  featured: boolean;
  order_index: number;
  is_active: boolean;
}

interface Skill {
  id: number;
  name: string;
  category: string;
  proficiency_level: number;
  icon: string;
  order_index: number;
  is_active: boolean;
}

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

export function usePortfolioData() {
  const [sections, setSections] = useState<Section[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolioData();
    
    // Set up real-time updates with polling
    const interval = setInterval(fetchPortfolioData, 3000); // Poll every 3 seconds
    
    // Listen for admin updates
    const handlePortfolioUpdate = () => {
      fetchPortfolioData(); // Immediate fetch when admin saves
    };
    
    window.addEventListener('portfolio-updated', handlePortfolioUpdate);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('portfolio-updated', handlePortfolioUpdate);
    };
  }, []);

  const fetchPortfolioData = async () => {
    try {
      const response = await fetch('/api/portfolio');
      const data = await response.json();
      
      setSections(data.sections || []);
      setProjects(data.projects || []);
      setSkills(data.skills || []);
      setExperience(data.experience || []);
    } catch (error) {
      console.error('Error fetching portfolio data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSection = (key: string) => {
    return sections.find(section => section.section_key === key);
  };

  return {
    sections,
    projects,
    skills,
    experience,
    loading,
    getSection,
    refetch: fetchPortfolioData
  };
}
