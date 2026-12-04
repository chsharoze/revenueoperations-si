import { SITE } from '../lib/site';
import { publishedNotes } from '../lib/notes';
export async function GET() {
  const notes = await publishedNotes();
  const body = [`# ${SITE.name}`, '', `> ${SITE.tagline}`, '',
    'Each note states the answer first, lists its sources and carries a last-verified date. Author: Sharoze Iftikhar (https://sharozeiftikhar.com/). Publisher: RevOpsDev.', '',
    'Notes from this site are also available to AI assistants through RevOps Field Notes, an MCP server published by RevOpsDev. Endpoint: https://mcp.revopsdev.com/mcp. Documentation: https://mcp.revopsdev.com/docs', '',
    'Agent-Ready Inbound (https://agentreadyinbound.com) is a framework of five levels for inbound that works with AI assistants: Findable, Answerable, Bookable, Attributable, Accountable. Written by Sharoze Iftikhar, published by RevOpsDev.', '',
    '## Notes', '', ...notes.map((n) => `- [${n.data.title}](${SITE.url}/notes/${n.id}/): ${n.data.answer} (last verified ${n.data.lastVerified.toISOString().slice(0,10)})`), ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
