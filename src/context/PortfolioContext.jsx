"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  defaultPortfolioData,
  getPortfolioData,
  savePortfolioData,
} from "../utils/portfolioData";

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(defaultPortfolioData);
  const [isLoading, setIsLoading] = useState(false);
  const isDirtyRef = useRef(false);

  useEffect(() => {
    const stored = getPortfolioData();
    if (stored !== defaultPortfolioData) {
      setPortfolioData(stored);
    }
  }, []);

  // Only persist to localStorage when user actually modifies data in Admin
  useEffect(() => {
    if (isDirtyRef.current) {
      savePortfolioData(portfolioData);
    }
  }, [portfolioData]);

  const updateSection = (section, data) => {
    setIsLoading(true);
    try {
      isDirtyRef.current = true;
      setPortfolioData((prev) => ({
        ...prev,
        [section]: data,
      }));
      return true;
    } catch (error) {
      console.error("Error updating section:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updatePersonal = (data) => updateSection("personal", data);
  const updateContact = (data) => updateSection("contact", data);
  const updateSocial = (data) => updateSection("social", data);
  const updateAbout = (data) => updateSection("about", data);
  const updateSkills = (data) => updateSection("skills", data);
  const updateProjects = (data) => updateSection("projects", data);
  const updateFooter = (data) => updateSection("footer", data);

  const addProject = (project) => {
    isDirtyRef.current = true;
    const newProject = {
      ...project,
      id: Date.now(),
    };
    setPortfolioData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
  };

  const updateProject = (id, updatedProject) => {
    isDirtyRef.current = true;
    setPortfolioData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updatedProject } : p)),
    }));
  };

  const deleteProject = (id) => {
    isDirtyRef.current = true;
    setPortfolioData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addSkill = (skill) => {
    isDirtyRef.current = true;
    const newSkill = {
      ...skill,
      id: Date.now(),
    };
    setPortfolioData((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill],
    }));
  };

  const updateSkill = (id, updatedSkill) => {
    isDirtyRef.current = true;
    setPortfolioData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...updatedSkill } : s)),
    }));
  };

  const deleteSkill = (id) => {
    isDirtyRef.current = true;
    setPortfolioData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const value = {
    portfolioData,
    isLoading,
    updatePersonal,
    updateContact,
    updateSocial,
    updateAbout,
    updateSkills,
    updateProjects,
    updateFooter,
    addProject,
    updateProject,
    deleteProject,
    addSkill,
    updateSkill,
    deleteSkill,
  };

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};
