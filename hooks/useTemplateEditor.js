import { useReducer, useEffect } from 'react';

const initialState = {
  template: {
    name: 'New Template',
    description: '',
    background_image_url: '',
    layers: []
  },
  activeLayerIndex: null,
};

function templateReducer(state, action) {
  switch (action.type) {
    case 'SET_TEMPLATE':
      return { ...state, template: action.payload };
    case 'UPDATE_TEMPLATE_META':
      return { ...state, template: { ...state.template, ...action.payload } };
    case 'ADD_LAYER': {
      const { layerType } = action.payload;
      const newLayer = {
        type: layerType,
        id: Date.now().toString(),
        content: layerType === 'text' ? 'New Text {{var}}' : layerType === 'image' ? 'https://example.com/icon.png' : '',
        position: { x: 50, y: 50 },
        style: { 
          fontSize: '24px', 
          color: layerType === 'shape' ? '#512da8' : '#333333',
          width: layerType === 'shape' ? '100' : '100',
          height: layerType === 'shape' ? '100' : '100'
        }
      };
      const layers = [...state.template.layers, newLayer];
      return {
        ...state,
        template: { ...state.template, layers },
        activeLayerIndex: layers.length - 1
      };
    }
    case 'UPDATE_LAYER': {
      const { index, updates } = action.payload;
      const layers = [...state.template.layers];
      layers[index] = { ...layers[index], ...updates };
      return { ...state, template: { ...state.template, layers } };
    }
    case 'REMOVE_LAYER': {
      const { index } = action.payload;
      const layers = state.template.layers.filter((_, i) => i !== index);
      return { ...state, template: { ...state.template, layers }, activeLayerIndex: null };
    }
    case 'SET_ACTIVE_LAYER':
      return { ...state, activeLayerIndex: action.payload };
    default:
      return state;
  }
}

export default function useTemplateEditor(editId) {
  const [state, dispatch] = useReducer(templateReducer, initialState);

  useEffect(() => {
    if (editId) {
      fetch(`/api/templates/${editId}`)
        .then(r => r.json())
        .then(data => {
          if (data && !data.error) dispatch({ type: 'SET_TEMPLATE', payload: data });
        });
    }
  }, [editId]);

  return { state, dispatch };
}
