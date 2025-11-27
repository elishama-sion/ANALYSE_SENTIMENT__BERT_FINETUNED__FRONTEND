<script lang="ts">
    let text = $state("");
    let result = $state<{ sentiment: string; score: string } | null>(null);
    let loading = $state(false);
    let error = $state<string | null>(null);

    async function analyzeSentiment() {
        if (!text.trim()) return;

        loading = true;
        error = null;
        result = null;

        try {
            const response = await fetch("/api/classify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Something went wrong");
            }

            result = await response.json();
        } catch (e: any) {
            error = e.message;
        } finally {
            loading = false;
        }
    }

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            analyzeSentiment();
        }
    }
</script>

<svelte:head>
    <title>FeelAI</title>
</svelte:head>

<main class="flex-1 flex items-center justify-center p-4 sm:p-8">
    <div class="w-full max-w-2xl relative group">
        <!-- Glass Card -->
        <div
            class="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"
        ></div>
        <div
            class="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl ring-1 ring-white/10"
        >
            <!-- Header -->
            <header class="text-center mb-10">
                <h1
                    class="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400 mb-4 tracking-tight"
                >
                    FeelAI
                </h1>
                <p class="text-slate-400 text-lg">
                    Discover the emotional tone of your text with advanced AI.
                </p>
            </header>

            <!-- Input Area -->
            <div class="space-y-4">
                <div class="relative">
                    <textarea
                        bind:value={text}
                        onkeydown={handleKeydown}
                        placeholder="How are you feeling today?"
                        rows="4"
                        disabled={loading}
                        class="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    ></textarea>
                    <div
                        class="absolute bottom-3 right-3 text-xs text-slate-500 font-medium"
                    >
                        Ctrl + Enter
                    </div>
                </div>

                <!-- Action Button -->
                <button
                    onclick={analyzeSentiment}
                    disabled={loading || !text.trim()}
                    class="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3"
                >
                    {#if loading}
                        <svg
                            class="animate-spin h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                class="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                stroke-width="4"
                            ></circle>
                            <path
                                class="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                        </svg>
                        Analyzing...
                    {:else}
                        <span>Analyze Sentiment</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="2"
                            stroke="currentColor"
                            class="w-5 h-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                            />
                        </svg>
                    {/if}
                </button>
            </div>

            <!-- Error Message -->
            {#if error}
                <div
                    class="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-center text-sm animate-fade-in"
                >
                    {error}
                </div>
            {/if}

            <!-- Result Display -->
            {#if result}
                <div
                    class="mt-8 pt-8 border-t border-white/10 animate-slide-up"
                >
                    <div class="relative overflow-hidden rounded-xl p-1">
                        <div
                            class="absolute inset-0 bg-gradient-to-r {result.sentiment ===
                            'Positive'
                                ? 'from-green-500 to-emerald-500'
                                : 'from-red-500 to-orange-500'} opacity-20 blur-lg"
                        ></div>
                        <div
                            class="relative bg-slate-900/80 backdrop-blur-md rounded-lg p-6 text-center border border-white/5"
                        >
                            <div
                                class="text-sm font-medium text-slate-400 uppercase tracking-widest mb-2"
                            >
                                Analysis Result
                            </div>

                            <div
                                class="flex items-center justify-center gap-4 mb-2"
                            >
                                <span class="text-5xl filter drop-shadow-lg">
                                    {result.sentiment === "Positive"
                                        ? "😊"
                                        : "😔"}
                                </span>
                                <div
                                    class="text-4xl font-bold {result.sentiment ===
                                    'Positive'
                                        ? 'text-emerald-400'
                                        : 'text-red-400'}"
                                >
                                    {result.sentiment}
                                </div>
                            </div>

                            <div
                                class="mt-4 flex items-center justify-center gap-2 text-slate-400 text-sm"
                            >
                                <span>Confidence Score:</span>
                                <div
                                    class="h-2 w-24 bg-slate-700 rounded-full overflow-hidden"
                                >
                                    <div
                                        class="h-full rounded-full {result.sentiment ===
                                        'Positive'
                                            ? 'bg-emerald-500'
                                            : 'bg-red-500'}"
                                        style="width: {Number(result.score) *
                                            100}%"
                                    ></div>
                                </div>
                                <span class="font-mono text-white"
                                    >{Math.round(
                                        Number(result.score) * 100,
                                    )}%</span
                                >
                            </div>
                        </div>
                    </div>
                </div>
            {/if}
        </div>
    </div>
</main>

<style>
    @keyframes fade-in {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes slide-up {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .animate-fade-in {
        animation: fade-in 0.3s ease-out forwards;
    }

    .animate-slide-up {
        animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
</style>
