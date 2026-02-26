# SuperInterview - Simulateur d'Entretien Vocal IA

Ce projet est un prototype fonctionnel d'un simulateur d'entretien d'embauche utilisant l'IA. L'utilisateur interagit vocalement avec un recruteur virtuel en temps réel.

## Vision Technique

L'objectif central est de minimiser le TTFT (Time To First Token) pour rendre l'interaction naturelle. Pour ce faire, j'ai privilégié une architecture orientée performance plutôt que de rester sur des modèles standards plus lents.

### Choix de la Stack

Framework : Next.js 16 (App Router) pour une gestion efficace des API Routes et du streaming.

LLM : Llama 3 (via Groq).

Choix stratégique : J'ai utilisé Groq car leur infrastructure LPU permet une vitesse d'inférence jusqu'à 10x plus rapide, ramenant la latence de réflexion du modèle à quelques millisecondes.

STT (Speech-to-Text) : Web Speech API (natif) pour une capture instantanée.

TTS (Text-to-Speech) : Web Speech Synthesis (Client-side) pour éviter l'aller-retour réseau supplémentaire d'un service cloud, garantissant une réponse vocale immédiate.

## Optimisations de la Latence

Pour répondre aux exigences de fluidité, j'ai implémenté :

1. LPU Inférence (Groq) : Utilisation de modèles open-source haute performance pour une latence de génération quasi nulle.

2. Streaming SSE (Server-Sent Events) : Traitement des chunks de données au format data: {...} en temps réel sur le frontend pour un affichage progressif.

3. Buffer de synthèse : Déclenchement de la voix dès que le premier paragraphe est stabilisé pour masquer le temps de traitement des phrases suivantes.

## Installation et Lancement du projet

1. **Cloner le repo :**
   ```bash
   git clone https://github.com/Nkono-mg/super-interview-ia.git
   cd super-interview-ia
   ```
2. Installer les dépendances :
   npm install

3. Variables d'environnement : Créer un fichier .env.local et voir le code dans le mail que j'ai envoyé
4. Lancer le projet : npm run dev
5. Normalement le projet marche bien, merci
