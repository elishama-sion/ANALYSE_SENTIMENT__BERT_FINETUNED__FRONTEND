<script lang="ts">
    import { page } from "$app/stores";

    const links = [
        { href: "/", label: "Classifieur" },
        { href: "/about", label: "About Us" },
        { href: "/team", label: "Team" },
    ];
</script>

<nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10 bg-slate-950/50 backdrop-blur-md"
>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
            <!-- Logo -->
            <div class="flex-shrink-0">
                <a
                    href="/"
                    class="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500"
                >
                    FeelAI
                </a>
            </div>

            <!-- Desktop Menu -->
            <div class="hidden md:block">
                <div class="ml-10 flex items-baseline space-x-4">
                    {#each links as link}
                        <a
                            href={link.href}
                            class="px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200
                            {$page.url.pathname === link.href
                                ? 'text-white bg-white/10'
                                : 'text-slate-300 hover:text-white hover:bg-white/5'}"
                        >
                            {link.label}
                        </a>
                    {/each}
                </div>
            </div>
        </div>
    </div>
</nav>
