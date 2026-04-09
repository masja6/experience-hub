'use client';
import { useState, useEffect } from 'react';

export default function useAssetsFilter() {
  const [assets, setAssets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [filters, setFilters] = useState({ category: 'all', status: 'all', orientation: 'all' });
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchAssets();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [activeTab, filters, searchTerm, sortBy]);

  const fetchAssets = () => {
    const params = new URLSearchParams();
    if (activeTab !== 'all') params.append('type', activeTab);
    if (filters.category !== 'all') params.append('category', filters.category);
    if (filters.status !== 'all') params.append('status', filters.status);
    if (filters.orientation !== 'all') params.append('orientation', filters.orientation);
    if (searchTerm) params.append('search', searchTerm);
    params.append('sortBy', sortBy);

    fetch(`/api/assets?${params.toString()}`)
      .then(res => res.json())
      .then(data => setAssets(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

  return {
    assets,
    searchTerm,
    setSearchTerm,
    activeTab,
    setActiveTab,
    filters,
    setFilters,
    sortBy,
    setSortBy
  };
}
