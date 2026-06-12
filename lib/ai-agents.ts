import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export interface SessionAnalysis {
  sessionQuality: number; // 0-100
  clientProgress: string;
  recommendedAdjustments: string[];
  nextProtocol: string;
  therapeuticNotes: string;
}

export interface ClientInsight {
  triggerPatterns: string[];
  progressTrend: 'improving' | 'stable' | 'declining';
  recommendedFrequency: string;
  keyObservations: string[];
}

export async function analyzeSessionWithAI(
  sessionData: {
    duration: number;
    protocolName: string;
    sudRatings: number[];
    clientNotes: string;
    therapistObservations: string;
    clientAge: number;
    clientHistory?: string;
  }
): Promise<SessionAnalysis> {
  const prompt = `
You are an expert EMDR (Eye Movement Desensitization and Reprocessing) therapist assistant AI.

Analyze this therapy session and provide clinical insights:

Session Data:
- Duration: ${sessionData.duration} minutes
- Protocol: ${sessionData.protocolName}
- Client Age: ${sessionData.clientAge} years
- SUD Ratings (0-10): ${sessionData.sudRatings.join(', ')}
- Client Notes: ${sessionData.clientNotes}
- Therapist Observations: ${sessionData.therapistObservations}
${sessionData.clientHistory ? `- Client History: ${sessionData.clientHistory}` : ''}

Provide a JSON response with:
{
  "sessionQuality": number 0-100,
  "clientProgress": string describing progress made,
  "recommendedAdjustments": [array of specific technique adjustments],
  "nextProtocol": string name of suggested next protocol,
  "therapeuticNotes": string clinical observations for next session
}

Focus on clinical accuracy, client safety, and evidence-based recommendations.
`;

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const responseText =
    message.content[0].type === 'text' ? message.content[0].text : '';
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  const analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

  return {
    sessionQuality: analysis.sessionQuality || 50,
    clientProgress: analysis.clientProgress || 'Session completed',
    recommendedAdjustments: analysis.recommendedAdjustments || [],
    nextProtocol: analysis.nextProtocol || 'Standard Adult',
    therapeuticNotes: analysis.therapeuticNotes || '',
  };
}

export async function generateClientInsights(clientData: {
  name: string;
  age: number;
  isPediatric: boolean;
  sessionHistory: Array<{
    date: string;
    protocol: string;
    sudStart: number;
    sudEnd: number;
    notes: string;
  }>;
  clinicalNotes: string;
}): Promise<ClientInsight> {
  const sessionSummary = clientData.sessionHistory
    .map(
      (s) =>
        `${s.date}: ${s.protocol} - SUD ${s.sudStart}→${s.sudEnd} - ${s.notes}`
    )
    .join('\n');

  const prompt = `
You are an expert EMDR therapy AI assistant analyzing client progress.

Client Profile:
- Name: ${clientData.name}
- Age: ${clientData.age}
- Type: ${clientData.isPediatric ? 'Pediatric' : 'Adult'}

Clinical Notes: ${clientData.clinicalNotes}

Session History:
${sessionSummary}

Provide a JSON response analyzing this client:
{
  "triggerPatterns": [array of identified trauma trigger patterns],
  "progressTrend": "improving" | "stable" | "declining",
  "recommendedFrequency": "string recommendation for session frequency",
  "keyObservations": [array of clinical insights from session data]
}

Base insights on EMDR best practices and the actual session data.
`;

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const responseText =
    message.content[0].type === 'text' ? message.content[0].text : '';
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  const insight = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

  return {
    triggerPatterns: insight.triggerPatterns || [],
    progressTrend: insight.progressTrend || 'stable',
    recommendedFrequency: insight.recommendedFrequency || 'Weekly',
    keyObservations: insight.keyObservations || [],
  };
}

export async function generateTherapistGuidance(sessionContext: {
  protocolName: string;
  currentSUD: number;
  clientAge: number;
  recentProgress: string;
  currentPhase: 'assessment' | 'desensitization' | 'installation' | 'closure';
}): Promise<string> {
  const prompt = `
You are a real-time EMDR therapy coach providing live guidance.

Current Session Context:
- Protocol: ${sessionContext.protocolName}
- Client SUD (0-10): ${sessionContext.currentSUD}
- Client Age: ${sessionContext.clientAge}
- Phase: ${sessionContext.currentPhase}
- Recent Progress: ${sessionContext.recentProgress}

Provide brief, actionable guidance (2-3 sentences max) for the therapist right now.
Focus on: technique adjustment, pacing, client observation, or next step.

Make it direct and clinically sound.
`;

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 256,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}

export async function recommendProtocolForClient(clientData: {
  age: number;
  isPediatric: boolean;
  trauma: string;
  previousProtocols: string[];
  currentProgress: string;
}): Promise<{ protocol: string; reasoning: string }> {
  const prompt = `
You are an EMDR protocol selection AI.

Client Info:
- Age: ${clientData.age}
- Type: ${clientData.isPediatric ? 'Pediatric' : 'Adult'}
- Trauma Type: ${clientData.trauma}
- Previously Used: ${clientData.previousProtocols.join(', ')}
- Current Status: ${clientData.currentProgress}

Available Protocols:
1. Standard Adult (1.5 Hz, moving dot)
2. Pediatric Calm (0.8 Hz, images)
3. Intense Trauma Work (2.5 Hz, moving dot)

Select the best next protocol and explain why in 1-2 sentences.

Respond as JSON: {"protocol": "...", "reasoning": "..."}
`;

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 512,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const responseText =
    message.content[0].type === 'text' ? message.content[0].text : '';
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  const result = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

  return {
    protocol: result.protocol || 'Standard Adult',
    reasoning: result.reasoning || 'No specific reasoning provided',
  };
}
