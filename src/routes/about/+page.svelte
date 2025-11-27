<svelte:head>
    <title>About Us - Sentiment AI</title>
</svelte:head>

<div class="max-w-4xl mx-auto pt-24 pb-12 px-4 sm:px-6 lg:px-8">
    <div
        class="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl"
    >
        <h1
            class="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400 mb-8"
        >
            About the Model
        </h1>

        <div class="space-y-8 text-slate-300 leading-relaxed">
            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">
                    Architecture: BERT
                </h2>
                <p>
                    Our sentiment analysis engine is powered by <strong
                        >BERT (Bidirectional Encoder Representations from
                        Transformers)</strong
                    >. Unlike traditional models that read text sequentially
                    (left-to-right or right-to-left), BERT reads the entire
                    sequence of words at once. This allows it to understand the
                    <em>context</em> of a word based on all of its surroundings.
                </p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">
                    How it Works
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div
                        class="bg-white/5 p-6 rounded-xl border border-white/10 text-center hover:bg-white/10 transition-colors"
                    >
                        <div class="text-3xl mb-2">📥</div>
                        <h3 class="font-bold text-white">Input</h3>
                        <p class="text-sm text-slate-400">
                            Raw text is tokenized into BERT-friendly format.
                        </p>
                    </div>
                    <div
                        class="bg-white/5 p-6 rounded-xl border border-white/10 text-center hover:bg-white/10 transition-colors"
                    >
                        <div class="text-3xl mb-2">🧠</div>
                        <h3 class="font-bold text-white">Processing</h3>
                        <p class="text-sm text-slate-400">
                            12 Transformer layers analyze deep contextual
                            relationships.
                        </p>
                    </div>
                    <div
                        class="bg-white/5 p-6 rounded-xl border border-white/10 text-center hover:bg-white/10 transition-colors"
                    >
                        <div class="text-3xl mb-2">📤</div>
                        <h3 class="font-bold text-white">Output</h3>
                        <p class="text-sm text-slate-400">
                            Classification as Positive or Negative with a
                            confidence score.
                        </p>
                    </div>
                </div>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">
                    Training Data
                </h2>
                <p>
                    The model was fine-tuned on a massive dataset of movie
                    reviews and social media comments. It has learned to detect
                    nuances like sarcasm, negation, and emphasis that simpler
                    models often miss.
                </p>
            </section>
        </div>
    </div>
</div>
