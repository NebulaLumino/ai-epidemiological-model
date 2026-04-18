import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) { _clientPromise = (async () => { const { default: OpenAI } = await import('openai'); return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' }); })(); }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { disease, population_data, intervention_scenarios } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: `You are an infectious disease epidemiologist and mathematical modeling expert. Build epidemiological models for the following disease and compare intervention scenarios.

Disease: ${disease}
Population Data: ${population_data}
Intervention Scenarios: ${intervention_scenarios}

Provide:
1. Recommended model type (SIR, SEIR, SEIRS, agent-based) with justified parameters
2. Key epidemiological parameters: R0, generation time, incubation period, infectious period, IFR/CFR
3. Model equations and compartments defined
4. Projected epidemic curve: peak infections, hospitalizations, deaths (without intervention)
5. Comparison table for each intervention scenario: reduction in peak, cases averted, deaths averted, cost-effectiveness
6. herd immunity threshold estimate
7. Critical vaccination coverage needed to suppress transmission
8. Time to epidemic peak with and without interventions
9. Second-wave risk assessment
10. Data requirements and surveillance recommendations to validate the model

Use established epidemiological frameworks (WHO, CDC modeling guidance).` }] });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) { return NextResponse.json({ error: err.message }, { status: 500 }); }
}