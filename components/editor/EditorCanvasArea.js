import React from 'react';

export default function EditorCanvasArea({ template, activeLayerIndex, setActiveLayerIndex }) {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', overflow: 'auto' }}>
       <div style={{ 
          width: '800px', 
          height: '400px', 
          background: '#ffffff', 
          backgroundImage: template.background_image_url ? `url(${template.background_image_url})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          border: '1px solid var(--border-color)',
          overflow: 'hidden'
       }}>
          {!template.background_image_url && (
            <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }} />
          )}
          
          {template.layers.map((layer, index) => {
             const isSelected = activeLayerIndex === index;
             
             let contentStyle = {
               position: 'absolute',
               left: `${layer.position.x}px`,
               top: `${layer.position.y}px`,
               cursor: 'move',
               border: isSelected ? '2px dashed var(--primary-color)' : '2px dashed transparent',
               padding: '4px',
               fontFamily: 'system-ui, sans-serif'
             };

             if (layer.type === 'text') {
               Object.assign(contentStyle, {
                  fontSize: layer.style?.fontSize || '24px',
                  color: layer.style?.color || '#333333',
                  fontWeight: layer.style?.fontWeight || 'normal',
                  whiteSpace: 'nowrap'
               });
               return (
                 <div key={index} style={contentStyle} onClick={() => setActiveLayerIndex(index)}>
                    {layer.content.replace(/{{([^}]+)}}/g, '[$1]')}
                 </div>
               );
             } 
             else if (layer.type === 'image') {
               Object.assign(contentStyle, {
                  width: `${layer.style?.width}px`,
                  height: `${layer.style?.height}px`,
                  backgroundImage: `url(${layer.content})`,
                  backgroundSize: 'cover'
               });
               return <div key={index} style={contentStyle} onClick={() => setActiveLayerIndex(index)} />;
             }
             else if (layer.type === 'shape') {
               Object.assign(contentStyle, {
                  width: `${layer.style?.width}px`,
                  height: `${layer.style?.height}px`,
                  backgroundColor: layer.style?.color,
                  borderRadius: layer.style?.borderRadius || '0'
               });
               return <div key={index} style={contentStyle} onClick={() => setActiveLayerIndex(index)} />;
             }
             return null;
          })}
       </div>
    </div>
  );
}
