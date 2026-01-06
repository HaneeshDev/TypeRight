
const COMMON_WORDS = [
    // Common English Words (Top 200)
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "I",
    "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
    "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
    "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
    "time", "make", "can", "know", "take", "people", "year", "good", "some", "could",
    "see", "other", "than", "then", "now", "look", "only", "come", "its", "over",
    "think", "also", "back", "after", "use", "two", "how", "our", "work", "first",
    "well", "way", "even", "new", "want", "because", "any", "these", "give", "day",
    "most", "us", "is", "are", "was", "were", "been", "has", "had", "may",
    "should", "call", "world", "school", "still", "try", "hand", "life", "tell", "write",
    "become", "here", "show", "house", "both", "between", "need", "mean", "feel", "put",
    "ask", "late", "help", "next", "great", "small", "big", "high", "long", "why",
    "where", "when", "under", "while", "off", "play", "end", "find", "home", "around",
    "left", "right", "place", "such", "against", "run", "without", "move", "like", "live",
    "believe", "hold", "bring", "happen", "next", "write", "provide", "sit", "stand", "lose",
    "pay", "meet", "include", "continue", "set", "learn", "change", "lead", "understand", "watch",
    "follow", "stop", "create", "speak", "read", "allow", "add", "spend", "grow", "open",
    "walk", "win", "offer", "remember", "love", "consider", "appear", "buy", "wait", "serve",
    "die", "send", "expect", "build", "stay", "fall", "cut", "reach", "kill", "remain",

    // Tech / Cyberpunk Theme
    "system", "program", "code", "input", "output", "data", "cache", "memory", "storage",
    "stack", "queue", "heap", "array", "variable", "string", "number", "boolean", "object",
    "function", "class", "method", "module", "export", "import", "const", "let", "var",
    "async", "await", "promise", "thread", "process", "server", "client", "network", "protocol",
    "http", "https", "socket", "stream", "buffer", "compile", "runtime", "syntax", "error",
    "debug", "deploy", "build", "render", "component", "hook", "state", "effect", "context",
    "cyber", "punk", "neon", "grid", "matrix", "net", "web", "interface", "terminal", "console",
    "hack", "crack", "encrypt", "decrypt", "secure", "access", "root", "admin", "user", "guest",
    "pixel", "voxel", "render", "shader", "vertex", "logic", "gate", "circuit", "chip", "bios"
];

export function generateWords(count: number = 30): string {
    const words: string[] = [];
    for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * COMMON_WORDS.length);
        words.push(COMMON_WORDS[randomIndex]);
    }
    return words.join(" ");
}
