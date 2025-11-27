import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
    const { text } = await request.json();

    // Mock delay to simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!text || text.trim().length === 0) {
        return json({ error: 'Please enter some text.' }, { status: 400 });
    }

    // Simple mock logic
    const lowerText = text.toLowerCase();
    let sentiment = 'Positive';
    let score = 0.85;

    if (lowerText.includes('hate') || lowerText.includes('bad') || lowerText.includes('terrible') || lowerText.includes('sad')) {
        sentiment = 'Negative';
        score = 0.92;
    } else if (lowerText.includes('love') || lowerText.includes('good') || lowerText.includes('great') || lowerText.includes('happy')) {
        sentiment = 'Positive';
        score = 0.95;
    } else {
        // Random-ish fallback
        sentiment = Math.random() > 0.5 ? 'Positive' : 'Negative';
        score = 0.60 + Math.random() * 0.3;
    }

    return json({
        sentiment,
        score: score.toFixed(2)
    });
};
