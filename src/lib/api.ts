export type Difficulty = 'simple' | 'advanced' | 'complicated';

const FALLBACK_QUOTES = {
    simple: [
        "The sun rises in the east.",
        "Keep it simple, stupid.",
        "Code is poetry.",
        "Less is more.",
        "Do what you love.",
        "Knowledge is power.",
        "Time is money.",
        "Life is short.",
        "Dream big.",
        "Stay hungry, stay foolish."
    ],
    advanced: [
        "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        "The only way to do great work is to love what you do. If you haven't found it yet, keep looking.",
        "In the middle of difficulty lies opportunity. Einstein knew this well.",
        "Happiness depends upon ourselves. Aristotle taught us this long ago.",
        "It does not matter how slowly you go as long as you do not stop.",
        "Everything you can imagine is real. Pablo Picasso was a visionary."
    ],
    complicated: [
        "In the midst of chaos, there is also opportunity. The greatest glory in living lies not in never falling, but in rising every time we fall.",
        "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
        "Two roads diverged in a wood, and I—I took the one less traveled by, And that has made all the difference.",
        "The best time to plant a tree was 20 years ago. The second best time is now. Do not wait for the perfect moment.",
        "It is during our darkest moments that we must focus to see the light. Aristotle Onassis."
    ]
};

export async function fetchWords(count: number = 50, difficulty: Difficulty = 'simple'): Promise<string> {
    let url = 'https://api.quotable.io/quotes/random';

    // Parameters to ensure volume of text
    switch (difficulty) {
        case 'simple':
            // Fetch multiple short quotes
            url += '?limit=8&maxLength=50';
            break;
        case 'advanced':
            // Fetch multiple medium quotes
            url += '?limit=5&minLength=60&maxLength=100';
            break;
        case 'complicated':
            // Fetch multiple long quotes
            url += '?limit=3&minLength=120';
            break;
    }

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch quotes");
        const data = await res.json();
        // data is Array<{ content: string, ... }>
        if (Array.isArray(data)) {
            return data.map((q: any) => q.content).join(" ");
        }
        return (data as any).content || "Error parsing quotes";
    } catch (error) {
        console.warn("API Fetch Error (using fallback):", error);

        // Return multiple fallback quotes to fill space
        const fallbacks = FALLBACK_QUOTES[difficulty];
        // Shuffle and pick 3-5
        const shuffled = [...fallbacks].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 5).join(" ");
    }
}
