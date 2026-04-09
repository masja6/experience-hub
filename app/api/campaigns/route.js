import { NextResponse } from 'next/server';

// In-memory array to simulate DB
let campaigns = [
  { id: 'c1', name: 'MMT Diwali Mega Sale 2026', creator: 'Sarah (Creative Lead)', status: 'Active', assets: 45, templates: 12, guardrailsProfile: 'Strict', createdAt: Date.now() },
  { id: 'c2', name: 'GoIbibo Summer Push (Hotels)', creator: 'Pooja (Hotels)', status: 'Active', assets: 18, templates: 4, guardrailsProfile: 'Standard', createdAt: Date.now() - 100000 },
  { id: 'c3', name: 'redBus Weekend Commute', creator: 'Vikram (Transport)', status: 'Archived', assets: 110, templates: 22, guardrailsProfile: 'Relaxed', createdAt: Date.now() - 500000 }
];

export async function GET() {
  return NextResponse.json(campaigns);
}

export async function POST(req) {
  const body = await req.json();
  const newCampaign = {
    id: 'c' + Date.now(),
    name: body.name,
    creator: body.creator || 'Current User',
    status: 'Active',
    assets: 0,
    templates: 0,
    guardrailsProfile: body.guardrailsProfile || 'Standard',
    createdAt: Date.now()
  };
  campaigns.unshift(newCampaign);
  return NextResponse.json(newCampaign);
}

export async function PUT(req) {
  const body = await req.json();
  const index = campaigns.findIndex(c => c.id === body.id);
  if (index > -1) {
    campaigns[index] = { ...campaigns[index], ...body };
    return NextResponse.json(campaigns[index]);
  }
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}
