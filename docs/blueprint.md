# **App Name**: NeuroNest

## Core Features:

- Secure User Authentication: Allows caregivers to sign up and log in using email/password or Google, with data stored securely and linked to their authenticated user ID.
- Behavior Logging & Tracking: Caregivers can log daily data including mood, sleep hours, triggers, meltdown occurrences, and notes. This data is stored in the 'behavior_logs' Firestore collection.
- AI Meltdown Risk Analysis: A Cloud Function analyzes the last 14 days of logged behavior data from Firestore using rule-based logic to calculate and display a daily meltdown risk percentage (0-100%). The tool's output is stored in the 'risk_analysis' collection.
- Smart Routine Builder: Caregivers create structured daily schedules with task names, image icons, start times, and durations. Tasks are stored in Firestore's 'routines' collection and displayed in a visual card format with countdown timers.
- AI Care Assistant Chatbot: Integrates Google Gemini via a Cloud Function to provide an AI-powered chat assistant. Caregivers can ask questions, and the tool offers calm, step-by-step, non-medical guidance and preventive suggestions.
- Communication Support Board: A picture-based communication board where children can tap icons, triggering Web Speech API for text-to-speech output. Frequently used selections are stored in Firestore for pattern tracking.
- Personalized Sensory Profile Analyzer: Caregivers complete a questionnaire about sensory sensitivities. The tool classifies the child (sensory seeking, avoiding, or mixed) based on responses and uses AI to generate personalized environment recommendations, stored in 'sensory_profiles'.

## Style Guidelines:

- Primary color: Soft blue (#6695E6) to evoke a sense of calm and reliability, appropriate for digital care and support applications.
- Background color: Very light desaturated blue (#E8EDF2) to ensure clarity and provide a clean, uncluttered visual space in a light theme.
- Accent color: Gentle lavender (#BF96E6), providing a complementary touch that supports a soft, reassuring, and child-friendly aesthetic.
- Headline and Body Font: 'Inter' (sans-serif) for its modern, clean, and highly legible characteristics, suitable for conveying important information clearly.
- Use clear, universally recognizable line or solid icons throughout the app, with playful and simple designs for the communication board and task images to aid understanding.
- Utilize card-based layouts with softly rounded corners for content organization. Implement large, accessible buttons for easy interaction, ensuring responsiveness across mobile and web platforms. Include a 'Calm Mode' toggle for a low sensory UI experience with simplified visuals.
- Incorporate subtle, non-distracting animations for transitions and feedback on user interactions to enhance the user experience without overstimulating.