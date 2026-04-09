'use client';
import { useState, useEffect } from 'react';

export default function useCreativeBuilderData(isOpen, initialData) {
  const [templates, setTemplates] = useState([]);
  const [recommendedDocs, setRecommendedDocs] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  
  const [mapping, setMapping] = useState({});
  const [previewUrl, setPreviewUrl] = useState('');
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [validationWarnings, setValidationWarnings] = useState([]);
  
  const [bgType, setBgType] = useState('template'); 
  const [damBackgrounds, setDamBackgrounds] = useState([]);
  const [selectedDamBg, setSelectedDamBg] = useState('');
  
  const [aiPrompt, setAiPrompt] = useState('');
  const [campaignIntent, setCampaignIntent] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiBgUrl, setAiBgUrl] = useState('');

  const requiresApproval = bgType === 'ai' && aiBgUrl;

  useEffect(() => {
    if (isOpen) {
      if (templates.length === 0) {
        fetch('/api/templates')
          .then(res => res.json())
          .then(data => {
            setTemplates(data || []);
            if (initialData?.templateId) {
              const t = data.find(x => x.id === initialData.templateId);
              setSelectedTemplate(t);
              setMapping(initialData.mapping || {});
              setPreviewUrl(initialData.previewUrl || '');
            }
          });
      }

      fetch('/api/templates/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context: { lob: 'flights', channel: 'whatsapp' } })
      })
      .then(r => r.json())
      .then(data => setRecommendedDocs(data.recommendations || []))
      .catch(console.error);

      fetch('/api/assets?type=photo')
        .then(r => r.json())
        .then(data => {
          setDamBackgrounds(data || []);
          if (data && data.length > 0 && !selectedDamBg) setSelectedDamBg(data[0].url);
        });
    }
  }, [isOpen]);

  const handleTemplateChange = (e) => {
    const t = templates.find(x => x.id === e.target.value);
    setSelectedTemplate(t);
    const initialMap = {};
    if (t?.variables) {
       t.variables.forEach(v => {
         initialMap[v] = '';
         if (v === 'username') initialMap[v] = '$.personalDetails.firstName';
         if (v === 'discountAmt') initialMap[v] = '2,500';
         if (v === 'origin') initialMap[v] = 'DEL';
         if (v === 'destination') initialMap[v] = 'GOA';
       });
    }
    setMapping(initialMap);
    setPreviewUrl('');
    setBgType('template');
    setValidationWarnings([]);
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt) return;
    setAiGenerating(true);
    setValidationWarnings([]);
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: aiPrompt,
          context: { campaignIntent }
        })
      });
      const data = await res.json();
      setAiBgUrl(data.url);
    } catch(e) { console.error(e); }
    setAiGenerating(false);
  };

  const renderPreview = async () => {
    if (!selectedTemplate) return;
    setLoadingPreview(true);
    try {
      const mockVariables = {};
      Object.keys(mapping).forEach(k => {
         mockVariables[k] = mapping[k].startsWith('$.') ? '[User Data]' : mapping[k];
      });

      if (bgType === 'dam' && selectedDamBg) mockVariables.backgroundUrl = selectedDamBg;
      if (bgType === 'ai' && aiBgUrl) mockVariables.backgroundUrl = aiBgUrl;

      const [resRender, resValidate] = await Promise.all([
        fetch('/api/render', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ template_id: selectedTemplate.id, variables: mockVariables })
        }),
        fetch('/api/ai/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
             prompt: bgType === 'ai' ? aiPrompt : null,
             template: { id: selectedTemplate.id },
             mapping: mapping 
          })
        })
      ]);

      const renderData = await resRender.json();
      setPreviewUrl(renderData.image_url);

      const validateData = await resValidate.json();
      setValidationWarnings(validateData.warnings || []);
    } catch (e) {
      console.error(e);
    }
    setLoadingPreview(false);
  };

  const applyAiSuggestion = (suggestion) => {
    const cleanSuggestion = suggestion.replace("Append '", "").replace("'", "");
    setAiPrompt(prev => prev.trim() + ' ' + cleanSuggestion);
  };

  return {
    templates, recommendedDocs, selectedTemplate, mapping, setMapping,
    previewUrl, loadingPreview, validationWarnings, setValidationWarnings,
    bgType, setBgType, damBackgrounds, selectedDamBg, setSelectedDamBg,
    aiPrompt, setAiPrompt, campaignIntent, setCampaignIntent, aiGenerating, aiBgUrl, requiresApproval,
    handleTemplateChange, handleAiGenerate, renderPreview, applyAiSuggestion
  };
}
