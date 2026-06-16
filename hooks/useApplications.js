"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "flex-applications-v2";

export function useApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setApplications(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }, [applications]);

  const metrics = useMemo(() => {
    const interviews = applications.filter((item) => item.status === "Interviewing" || item.status === "Offer").length;
    const pending = applications.filter((item) => item.status === "Applied" || item.status === "Wishlist").length;

    return {
      total: applications.length,
      interviews,
      pending
    };
  }, [applications]);

  function updateStatus(id, status) {
    setApplications((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  function addApplication(application) {
    setApplications((current) => [
      {
        ...application,
        id: `app-${Date.now()}`
      },
      ...current
    ]);
  }

  function deleteApplication(id) {
    setApplications((current) => current.filter((item) => item.id !== id));
  }

  return { applications, metrics, addApplication, updateStatus, deleteApplication };
}
