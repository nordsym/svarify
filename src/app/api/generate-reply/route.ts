import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { review, rating, authorName, businessName, tone, length } = await request.json()

    // If no API key, return a mock response for demo purposes
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({
        reply: generateMockReply(review, rating, authorName, businessName, tone, length),
      })
    }

    const toneInstructions = {
      professional: 'Använd en professionell och formell ton.',
      warm: 'Använd en varm, personlig och vänlig ton.',
      casual: 'Använd en avslappnad och casual ton.',
    }

    const lengthInstructions = {
      short: 'Håll svaret kort, max 2 meningar.',
      medium: 'Skriv ett lagom långt svar på 3-4 meningar.',
      long: 'Skriv ett utförligt svar på 5-6 meningar.',
    }

    const isNegative = rating <= 2
    const negativeInstructions = isNegative
      ? `
VIKTIGT: Detta är en negativ recension. Följ dessa riktlinjer:
- Var empatisk och visa förståelse
- Be om ursäkt för upplevelsen utan att bli defensiv
- Argumentera INTE emot kundens åsikt
- Erbjud kontakt för att lösa problemet (t.ex. "Kontakta oss gärna på...")
- Visa att du tar feedbacken på allvar
`
      : ''

    const prompt = `Du är en AI-assistent som hjälper svenska företag att svara på kundrecensioner.

Företagsnamn: ${businessName}
Kundens namn: ${authorName}
Betyg: ${rating}/5 stjärnor
Recension: "${review}"

${toneInstructions[tone as keyof typeof toneInstructions]}
${lengthInstructions[length as keyof typeof lengthInstructions]}
${negativeInstructions}

Instruktioner:
- Skriv på svenska
- Referera till specifika detaljer från recensionen
- Använd kundens namn om lämpligt
- Var autentisk, undvik klichéer
- Inkludera INTE "Med vänliga hälsningar" eller liknande avslut
- Skriv ENDAST svaret, ingen inledning eller förklaring

Skriv svaret:`

    const message = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 300,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    })

    const reply = message.content[0].type === 'text' ? message.content[0].text : ''

    return NextResponse.json({ reply: reply.trim() })
  } catch (error) {
    console.error('Error generating reply:', error)
    return NextResponse.json(
      { error: 'Failed to generate reply', reply: 'Kunde inte generera svar. Försök igen.' },
      { status: 500 }
    )
  }
}

// Mock reply generator for demo without API key
function generateMockReply(
  review: string,
  rating: number,
  authorName: string,
  businessName: string,
  tone: string,
  length: string
): string {
  const firstName = authorName.split(' ')[0]
  
  if (rating <= 2) {
    // Negative review response
    const responses = {
      short: `Tack för din feedback, ${firstName}. Vi beklagar verkligen din upplevelse och skulle gärna prata med dig om hur vi kan göra det rätt.`,
      medium: `Tack för att du tog dig tid att dela din upplevelse, ${firstName}. Vi på ${businessName} är ledsna att höra att ditt besök inte levde upp till förväntningarna. Din feedback är viktig för oss och vi tar den på största allvar. Kontakta oss gärna direkt så vi kan diskutera hur vi kan göra det bättre.`,
      long: `Tack för din ärliga feedback, ${firstName}. Vi på ${businessName} är verkligen ledsna att höra om din upplevelse. Det här är inte den standard vi strävar efter och vi tar dina synpunkter på största allvar. Vi skulle uppskatta möjligheten att prata med dig personligen om vad som hände. Kontakta oss gärna på telefon eller mejl så vi kan diskutera hur vi kan rätta till situationen. Vi hoppas få chansen att visa dig vad vi verkligen kan erbjuda.`,
    }
    return responses[length as keyof typeof responses] || responses.medium
  }

  // Positive/neutral review response
  const toneResponses = {
    professional: {
      short: `Tack för din recension, ${firstName}. Vi uppskattar att du valde ${businessName}.`,
      medium: `Tack så mycket för din fina recension, ${firstName}. Det gläder oss att höra att du hade en positiv upplevelse hos ${businessName}. Vi sätter stort värde på dina ord och hoppas få välkomna dig tillbaka snart.`,
      long: `Tack så mycket för din positiva recension, ${firstName}. Det är oerhört glädjande för oss på ${businessName} att höra att du hade en så bra upplevelse. Feedback som din motiverar hela vårt team att fortsätta leverera högkvalitativ service. Vi ser verkligen fram emot att välkomna dig tillbaka vid nästa tillfälle.`,
    },
    warm: {
      short: `Åh, tack ${firstName}! 💖 Så roligt att du trivdes hos oss!`,
      medium: `Tack så himla mycket för de fina orden, ${firstName}! 😊 Det värmer verkligen att höra att du hade en bra upplevelse hos oss på ${businessName}. Vi ser fram emot ditt nästa besök!`,
      long: `Vad glad jag blir av att läsa detta, ${firstName}! 💖 Tack så otroligt mycket för din fina recension. Det betyder jättemycket för oss på ${businessName} att höra att du trivdes och hade en bra upplevelse. Det är kunder som du som gör vårt jobb så roligt! Vi ser jättemycket fram emot att träffa dig igen snart. Ha det fint så länge! ✨`,
    },
    casual: {
      short: `Tack ${firstName}! Kul att du gillade det, ses snart! 🙌`,
      medium: `Hey ${firstName}, tack för feedbacken! Riktigt kul att höra att du hade det bra hos oss. Hoppas vi ses igen snart! 🙌`,
      long: `Tack för det ${firstName}! Superkul att läsa att allt funkade bra och att du hade en nice upplevelse hos oss på ${businessName}. Det är sånt här som gör jobbet värt det! Sväng förbi igen när som helst, du är alltid välkommen. Peace! ✌️`,
    },
  }

  const toneKey = tone as keyof typeof toneResponses
  const lengthKey = length as keyof typeof toneResponses.professional
  
  return toneResponses[toneKey]?.[lengthKey] || toneResponses.warm.medium
}
