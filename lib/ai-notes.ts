import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function generateSessionNotes(sessionData: {
  protocol: string;
  duration: number;
  sudStart: number;
  sudEnd: number;
  clientObservations: string;
  therapistObservations: string;
}): Promise<string> {
  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 512,
    messages: [
      {
        role: 'user',
        content: `Generate concise EMDR session notes:
        
Protocol: ${sessionData.protocol}
Duration: ${sessionData.duration} minutes
SUD: ${sessionData.sudStart} → ${sessionData.sudEnd}
Client: "${sessionData.clientObservations}"
Therapist: "${sessionData.therapistObservations}"

Format as clinical progress notes (3-4 sentences, clinical tone).`,
      },
    ],
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}
