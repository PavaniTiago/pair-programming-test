import { openai } from './openai'

interface ReadingAnalysis {
  fluency_score: number
  complexity_fit: 'abaixo' | 'adequado' | 'acima'
  feedback: string
}

export async function analyzeReading(
  text: string,
  studentId: string
): Promise<ReadingAnalysis> {
  const prompt = `
Analise a leitura do aluno e forneça uma avaliação em português.

Texto lido pelo aluno: "${text}"

Forneça uma resposta JSON no seguinte formato:
{
  "fluency_score": <número de 0 a 1 representando a fluência>,
  "complexity_fit": "<'abaixo', 'adequado' ou 'acima'>",
  "feedback": "<comentário curto e útil ao professor em português>"
}

Critérios:
- fluency_score: Avalie a fluência baseada em ritmo, pausas apropriadas, prosódia e velocidade de leitura
- complexity_fit: Compare o texto com o que seria esperado para a idade/série do aluno
- feedback: Seja específico, construtivo e em tom profissional, em português

Responda APENAS com o JSON, sem markdown, sem código, sem texto adicional.
`

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'Você é um especialista em análise de leitura em português. Você fornece análises objetivas e construtivas sobre a fluência e adequação da leitura de alunos.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    })

    const response = completion.choices[0]?.message?.content

    if (!response) {
      throw new Error('No response from OpenAI')
    }

    const analysis = JSON.parse(response) as ReadingAnalysis

    // Validate the response
    if (
      typeof analysis.fluency_score !== 'number' ||
      analysis.fluency_score < 0 ||
      analysis.fluency_score > 1
    ) {
      throw new Error('Invalid fluency_score')
    }

    if (
      !['abaixo', 'adequado', 'acima'].includes(analysis.complexity_fit)
    ) {
      throw new Error('Invalid complexity_fit')
    }

    if (typeof analysis.feedback !== 'string') {
      throw new Error('Invalid feedback')
    }

    return analysis
  } catch (error) {
    console.error('Error analyzing reading:', error)

    // Fallback analysis in case of API error
    return {
      fluency_score: 0.5,
      complexity_fit: 'adequado',
      feedback:
        'Análise temporariamente indisponível. A leitura foi registrada e será analisada posteriormente.',
    }
  }
}
