
<script lang="ts">
    let menuOpen = false;

    const links = [
        { name: "Home", href: "#home" },
        { name: "Projects", href: "#projects" },
        { name: "About", href: "#about" },
        { name: "Resume", href: "#resume" },
        { name: "Contact", href: "#contact" }
    ];
</script>

<nav class="navbar">
    <a href="#home" class="logo" onclick={() => menuOpen = false}>
        Sydney Fung<span>.</span>
    </a>

    <button
        class="menu-toggle"
        onclick={() => menuOpen = !menuOpen}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
    >
        {menuOpen ? "✕" : "☰"}
    </button>

    <div class:open={menuOpen} class="nav-links">
        {#each links as link}
            <a
                href={link.href}
                onclick={() => menuOpen = false}
            >
                {link.name}
            </a>
        {/each}
    </div>
</nav>

<style>
    .navbar {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 1000;

        display: flex;
        align-items: center;
        justify-content: space-between;

        padding: 22px max(24px, calc((100% - 1100px) / 2));

        background: rgba(11, 17, 27, 0.85);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);

        border-bottom: 1px solid var(--border-blue);
        box-shadow: 0 4px 20px var(--blue-glow-soft);
    }

    .logo {
        font-size: 1.35rem;
        font-weight: 750;
        color: var(--text);
        text-decoration: none;
    }

    .logo span {
        color: var(--accent);
    }

    .nav-links {
        display: flex;
        gap: 28px;
        align-items: center;
    }

    .nav-links a {
        color: var(--text-muted);
        text-decoration: none;
        font-size: 0.95rem;
        transition: color 0.2s;
    }

    .nav-links a:hover {
        color: var(--accent);
    }

    .menu-toggle {
        display: none;
        background: none;
        border: none;
        color: var(--text);
        font-size: 1.5rem;
        cursor: pointer;
    }

    @media (max-width: 650px) {
        .navbar {
            flex-wrap: wrap;
        }

        .menu-toggle {
            display: block;
        }

        .nav-links {
            display: none;
            flex-direction: column;
            align-items: flex-start;
            width: 100%;
            padding-top: 20px;
            gap: 18px;
        }

        .nav-links.open {
            display: flex;
        }
    }
</style>
