import { ProjectItem } from '../types';
import { PROJECT_ITEMS } from '../data/portfolioData';

const STORAGE_KEY = 'dinesh_custom_projects_v1';

export function getStoredProjects(): ProjectItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return PROJECT_ITEMS;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      const defaultMap = new Map(PROJECT_ITEMS.map(p => [p.id, p]));
      return parsed.map((p: ProjectItem) => {
        if (defaultMap.has(p.id)) {
          return {
            ...defaultMap.get(p.id)!,
            ...p,
          };
        }
        return p;
      });
    }
  } catch (e) {
    console.warn('Failed to load projects from localStorage:', e);
  }
  return PROJECT_ITEMS;
}

export function saveStoredProjects(projects: ProjectItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (e) {
    console.warn('Failed to save projects to localStorage:', e);
  }
}

export function addProjectToStorage(newProject: ProjectItem): ProjectItem[] {
  const current = getStoredProjects();
  const updated = [newProject, ...current];
  saveStoredProjects(updated);
  return updated;
}

export function deleteProjectFromStorage(id: string): ProjectItem[] {
  const current = getStoredProjects();
  const updated = current.filter(p => p.id !== id);
  saveStoredProjects(updated);
  return updated;
}

export function restoreProjectToStorage(project: ProjectItem, index?: number): ProjectItem[] {
  const current = getStoredProjects();
  const updated = [...current];
  if (typeof index === 'number' && index >= 0 && index <= updated.length) {
    updated.splice(index, 0, project);
  } else {
    updated.unshift(project);
  }
  saveStoredProjects(updated);
  return updated;
}

export function resetProjectsToDefault(): ProjectItem[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  return PROJECT_ITEMS;
}

