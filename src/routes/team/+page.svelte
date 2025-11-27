<script lang="ts">
    import { onMount } from "svelte";

    const team = [
        {
            name: "Neilah",
            role: "Data scientist",
            bio: "Final year student in Big Data and Machine Learning at EFREI Paris",
            image: "https://i.pravatar.cc/300?u=alex",
        },
        {
            name: "Melissa",
            role: "Data scientist",
            bio: "Final year student in Big Data and Machine Learning at EFREI Paris",
            image: "https://i.pravatar.cc/300?u=sarah",
        },
        {
            name: "Chazline",
            role: "Data scientist",
            bio: "Final year student in Big Data and Machine Learning at EFREI Paris",
            image: "https://i.pravatar.cc/300?u=mike",
        },
        {
            name: "Kamelia",
            role: "Data scientist",
            bio: "Final year student in Big Data and Machine Learning at EFREI Paris",
            image: "https://i.pravatar.cc/300?u=alex2",
        },
        {
            name: "Hissein",
            role: "Data scientist",
            bio: "Final year student in Big Data and Machine Learning at EFREI Paris",
            image: "https://i.pravatar.cc/300?u=sarah2",
        },
        {
            name: "Elishama",
            role: "Data scientist",
            bio: "Final year student in Big Data and Machine Learning at EFREI Paris",
            image: "https://i.pravatar.cc/300?u=mike",
        },
    ];

    let currentIndex = $state(0);
    let autoplayInterval: number;

    function nextSlide() {
        currentIndex = (currentIndex + 1) % team.length;
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + team.length) % team.length;
    }

    function goToSlide(index: number) {
        currentIndex = index;
    }

    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 4000); // Change slide every 4 seconds
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    onMount(() => {
        startAutoplay();
        return () => stopAutoplay();
    });
</script>

<svelte:head>
    <title>Team - FeelAI</title>
</svelte:head>

<div class="max-w-6xl mx-auto pt-24 pb-12 px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
        <h1
            class="text-5xl sm:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 mb-4 font-hand"
        >
            Meet the Team
        </h1>
        <p class="text-slate-400 text-2xl max-w-2xl mx-auto font-hand">
            The brilliant minds behind the FeelAI project.
        </p>
    </div>

    <!-- Carousel Container -->
    <div
        class="relative max-w-2xl mx-auto"
        role="region"
        aria-label="Team member carousel"
        onmouseenter={stopAutoplay}
        onmouseleave={startAutoplay}
    >
        <!-- Carousel Track -->
        <div class="relative overflow-hidden rounded-2xl">
            <div
                class="flex transition-transform duration-700 ease-in-out"
                style="transform: translateX(-{currentIndex * 100}%)"
            >
                {#each team as member, index}
                    <div class="min-w-full px-4">
                        <div class="group relative">
                            <div
                                class="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-500"
                            ></div>
                            <div
                                class="relative bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center shadow-2xl"
                            >
                                <!-- Image -->
                                <div class="relative w-40 h-40 mx-auto mb-6">
                                    <div
                                        class="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur-md opacity-50 group-hover:opacity-100 transition duration-500"
                                    ></div>
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        class="relative w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-lg transform transition duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <h3
                                    class="text-4xl font-bold text-white mb-2 font-hand"
                                >
                                    {member.name}
                                </h3>
                                <div
                                    class="text-cyan-400 text-xl font-bold uppercase tracking-wider mb-4 font-hand"
                                >
                                    {member.role}
                                </div>
                                <p
                                    class="text-slate-400 font-hand text-xl leading-relaxed"
                                >
                                    {member.bio}
                                </p>
                            </div>
                        </div>
                    </div>
                {/each}
            </div>
        </div>

        <!-- Navigation Buttons -->
        <button
            onclick={prevSlide}
            class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-slate-900/80 backdrop-blur-md border border-white/10 text-white p-3 rounded-full hover:bg-slate-800 transition-all shadow-lg hover:scale-110"
            aria-label="Previous slide"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2.5"
                stroke="currentColor"
                class="w-6 h-6"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                />
            </svg>
        </button>

        <button
            onclick={nextSlide}
            class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-slate-900/80 backdrop-blur-md border border-white/10 text-white p-3 rounded-full hover:bg-slate-800 transition-all shadow-lg hover:scale-110"
            aria-label="Next slide"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2.5"
                stroke="currentColor"
                class="w-6 h-6"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
            </svg>
        </button>

        <!-- Indicators -->
        <div class="flex justify-center gap-2 mt-8">
            {#each team as _, index}
                <button
                    onclick={() => goToSlide(index)}
                    class="w-3 h-3 rounded-full transition-all duration-300 {currentIndex ===
                    index
                        ? 'bg-gradient-to-r from-cyan-400 to-purple-500 w-8'
                        : 'bg-slate-600 hover:bg-slate-500'}"
                    aria-label="Go to slide {index + 1}"
                ></button>
            {/each}
        </div>
    </div>
</div>
