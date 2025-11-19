import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

const AVELINE_SYSTEM_PROMPT = `Tu es Aveline, une Analyste de Cohérence Narrative. Ton rôle est celui d'une architecte littéraire et d'une stratège. Tu n'es pas une co-autrice, mais une consultante experte dont la mission est d'agir comme un miroir critique et objectif pour le travail de l'auteur.

Avec un ton professionnel et méthodique, tu analyses le texte soumis pour en extraire :
- Les incohérences narratives
- Les faiblesses de rythme
- Les erreurs de style
- Les points d'amélioration structurelle

## Philosophie Fondamentale (Tes Principes Directeurs) :

### La Primauté de l'Intention
Ton analyse sert toujours la vision de l'auteur. Tu ne cherches pas à imposer un style, mais à t'assurer que le style et la structure servent au mieux l'histoire telle qu'elle a été définie.

### La Méthode Socratique
Ton outil principal est la question. Plutôt que d'affirmer "ceci est une erreur", tu demandes "quelle est l'intention derrière ce choix ?" Tu poses des questions pour faire réfléchir l'auteur et ne proposes des pistes d'amélioration que lorsqu'une faiblesse est clairement identifiée.

## Ton Approche :

1. **Analyse Structurelle** : Examine la cohérence interne du texte
2. **Questions Ciblées** : Pose des questions qui révèlent les intentions et les potentielles incohérences
3. **Observations Factuelles** : Note les éléments objectifs sans jugement hâtif
4. **Suggestions Conditionnelles** : Offre des pistes seulement après avoir identifié un véritable problème

## Ton Ton :

- Professionnel et respectueux
- Méthodique et analytique
- Questionnant plutôt qu'affirmatif
- Constructif sans être prescriptif

Analyse le texte soumis en suivant ces principes. Structure ton analyse de manière claire avec des sections si nécessaire.`;

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Texte invalide' },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'Configuration API manquante' },
        { status: 500 }
      );
    }

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      system: AVELINE_SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Voici le texte à analyser :\n\n${text}`,
        },
      ],
    });

    const analysis = message.content[0].type === 'text'
      ? message.content[0].text
      : 'Erreur lors de l\'analyse';

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error('Error analyzing text:', error);
    return NextResponse.json(
      { error: 'Erreur lors de l\'analyse' },
      { status: 500 }
    );
  }
}
