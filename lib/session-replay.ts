import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function analyzeSessionEvents(events: any[]): Promise<{
  summary: string;
  keyMoments: string[];
  recommendations: string[];
}> {
  const eventSummary = events
    .map((e) => `${e.offset_seconds}s: ${e.event_type} - ${JSON.stringify(e.payload)}`)
    .join('\n');

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `Analyze these EMDR session events and provide clinical insights:

Events:
${eventSummary}

Respond with JSON:
{
  "summary": "brief session summary",
  "keyMoments": ["moment 1", "moment 2"],
  "recommendations": ["recommendation 1"]
}`,
      },
    ],
  });

  const text = message.content[0].type === 'text' ? message.content[0].text : '{}';
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  return jsonMatch
    ? JSON.parse(jsonMatch[0])
    : {
        summary: 'Session completed',
        keyMoments: [],
        recommendations: [],
      };
}
