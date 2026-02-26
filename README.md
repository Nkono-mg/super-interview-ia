# SuperInterview - Simulateur d'Entretien Vocal IA

Ce projet est un prototype fonctionnel d'un simulateur d'entretien d'embauche utilisant l'IA. L'utilisateur interagit vocalement avec un recruteur virtuel en temps réel.

## Vision Technique

L'objectif principal de ce projet est de minimiser la **latence perçue** pour offrir une expérience de conversation fluide (STT -> LLM -> TTS)

### Choix de la Stack

- **Framework :** Next.js 16 (App Router) pour une structure SSR/Client hybride robuste.
- **LLM :** OpenAI GPT-4o avec **Streaming** (essentiel pour commencer l'affichage avant la fin de la génération).
- **STT (Speech-to-Text) :** Web Speech API (natif) pour une intégration rapide, extensible vers Deepgram pour du temps réel pur.
- **TTS (Text-to-Speech) :** Web Speech Synthesis pour la réactivité immédiate sans latence réseau supplémentaire.

## Optimisations de la Latence

Pour répondre aux contraintes du test, j'ai implémenté :

1.  **Streaming HTTP :** Utilisation des `ReadableStream` pour envoyer les tokens du LLM au frontend au fil de l'eau.
2.  **Gestion d'état asynchrone :** Déclenchement de la synthèse vocale dès la réception du premier chunk de texte complet.
3.  **UI Feedback :** Indicateurs visuels d'écoute pour réduire l'anxiété de l'utilisateur durant le traitement.

## Installation et Lancement du projet

1. **Cloner le repo :**
   ```bash
   git clone [https://github.com/VOTRE_PSEUDO/super-interview-ia.git](https://github.com/VOTRE_PSEUDO/super-interview-ia.git)
   cd super-interview-ia
   ```
2. Installer les dépendances :
   npm install

3. Variables d'environnement : Créer un fichier .env.local et ajouter votre clé API :
   OPENAI_API_KEY=votre_cle_ici
4. Lancer le projet : npm run dev
