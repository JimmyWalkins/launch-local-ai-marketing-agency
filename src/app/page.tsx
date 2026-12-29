'use client';

import { useState } from 'react';

const sampleLeads = [
  { id: 1, name: 'Joe Smith', business: "Joe's Plumbing", niche: 'plumbing', city: 'Bakersfield', phone: '+15551234567', email: 'joe@example.com', status: 'new', consent_sms: true, consent_email: true },
  { id: 2, name: 'Maria Garcia', business: 'Garcia Dental', niche: 'dentist', city: 'Bakersfield', phone: '+15559876543', email: 'maria@example.com', status: 'contacted', consent_sms: true, consent_email: true },
  { id: 3, name: 'Alex Chen', business: 'Chen Roofing', niche: 'roofing', city: 'Los Angeles', phone: '+15551112222', email: 'alex@example.com', status: 'qualified', consent_sms: false, consent_email: true },
];

export default function Home() {
  const [leads, setLeads] = useState(sampleLeads);
  const [selected, setSelected] = useState<any>(null);
  const [preview, setPreview] = useState<any>(null);
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog(prev => [...prev, `${new Date().toLocaleTimeString()}: ${msg}`]);

  const coldContact = (lead: any) => {
    if (!lead.consent_sms && !lead.consent_email) {
      addLog(`Cannot contact ${lead.name} — no consent (TCPA/CAN-SPAM compliance)`);
      return;
    }
    addLog(`Auto cold contact initiated for ${lead.business}`);
    if (lead.consent_sms) addLog(`[SMS] Hi ${lead.name}, we can help ${lead.business} get more local leads in ${lead.city}. Reply STOP to opt out.`);
    if (lead.consent_email) addLog(`[Email] Subject: Growth ideas for ${lead.business} — Personalized preview attached`);
    setLeads(leads.map(l => l.id === lead.id ? { ...l, status: 'contacted' } : l));
  };

  const generatePreview = async (lead: any) => {
    addLog(`AI Agent generating asset previews for ${lead.business}...`);
    const prompts = {
      logo: `Modern logo for ${lead.business}, ${lead.niche} in ${lead.city}`,
      website: `Premium website homepage mockup for ${lead.business}`,
      ad: `High-converting Google/Facebook ad for ${lead.business}`
    };
    setPreview({ lead, prompts, images: [] });
    addLog('Preview prompts ready. In live system, Grok Imagine generates images.');
  };

  const convertToPaid = (lead: any) => {
    addLog(`Lead ${lead.name} converted to PAID customer!`);
    addLog('Autopilot triggered: Building website...');
    addLog('Deploying to Vercel...');
    addLog('Launching Google Ads & Facebook Ads campaigns...');
    addLog('Running local SEO: GBP optimization, citations, on-page...');
    setLeads(leads.map(l => l.id === lead.id ? { ...l, status: 'paid' } : l));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <header className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Launch Local AI Marketing Agency OS
        </h1>
        <p className="text-zinc-400 mt-2">Lead Generator → Auto Outreach (SMS/Email) → AI Asset Previews → Paid Autopilot (Websites, Ads, Local SEO)</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-900 rounded-xl p-5 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-4">Leads from Generator</h2>
          <div className="space-y-3">
            {leads.map(lead => (
              <div key={lead.id} className="flex items-center justify-between p-4 bg-zinc-800 rounded-lg">
                <div>
                  <div className="font-medium">{lead.business} — {lead.name}</div>
                  <div className="text-sm text-zinc-400">{lead.niche} • {lead.city} • Status: <span className="capitalize">{lead.status}</span></div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => coldContact(lead)} className="px-3 py-1 bg-blue-600 rounded text-sm hover:bg-blue-500">Contact</button>
                  <button onClick={() => generatePreview(lead)} className="px-3 py-1 bg-purple-600 rounded text-sm hover:bg-purple-500">AI Preview</button>
                  <button onClick={() => convertToPaid(lead)} disabled={lead.status !== 'qualified'} className="px-3 py-1 bg-green-600 rounded text-sm hover:bg-green-500 disabled:opacity-50">Convert</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-4">Activity Log</h2>
          <div className="text-xs space-y-1 max-h-96 overflow-y-auto font-mono text-zinc-300">
            {log.length === 0 && <p className="text-zinc-500">Actions will appear here...</p>}
            {log.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </div>
      </div>

      {preview && (
        <div className="mt-6 bg-zinc-900 rounded-xl p-5 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-3">AI Asset Preview Agent — {preview.lead.business}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(preview.prompts).map(([key, prompt]) => (
              <div key={key} className="bg-zinc-800 p-3 rounded">
                <div className="text-sm font-medium capitalize mb-1">{key}</div>
                <div className="text-xs text-zinc-400">{prompt as string}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-cyan-400 mt-3">→ Connect to image generation API / Grok Imagine for live mockups</p>
        </div>
      )}

      <footer className="mt-8 text-xs text-zinc-500">
        Legal: Cold SMS requires prior express written consent (TCPA). Email must comply with CAN-SPAM. This demo uses only consented sample data. Always consult legal counsel.
      </footer>
    </div>
  );
}
