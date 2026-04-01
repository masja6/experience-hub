import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { prompt } = await request.json();
    
    // Simulate generation delay for text-to-image AI
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Array of abstract, high-quality backgrounds to simulate a realistic LLM generative output
    const mockAIImages = [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800',
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800',
      'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=800',
      'https://images.unsplash.com/photo-1506744626753-1fa44df14dd4?q=80&w=800'
    ];
    
    // Hash prompt to pick an image deterministically per prompt string
    const hash = prompt.split('').reduce((a, b) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a }, 0);
    const index = Math.abs(hash) % mockAIImages.length;
    
    return NextResponse.json({
      url: mockAIImages[index],
      aiGenerated: true,
      prompt
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 });
  }
}
