
<script lang="ts">
    import type { Project } from "../data/projects";

    let { project }: { project: Project } = $props();
</script>

<article class="project-card">

    <div class="project-image">
        {#if project.image}
            <img src={project.image} alt={project.title} />
        {:else}
            <div class="image-placeholder">
                <span>Project Preview</span>
            </div>
        {/if}
    </div>

    <div class="project-content">
        <span class="category">{project.category}</span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div class="technologies">
            {#each project.technologies as tech}
                <span>{tech}</span>
            {/each}
        </div>

        <div class="project-links">
            {#if project.github}
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                </a>
            {/if}

            {#if project.demo}
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    Live Demo ↗
                </a>
            {/if}
        </div>
    </div>

</article>

<style>
    .project-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 14px;
        overflow: hidden;
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .project-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.07);
    }

    .project-image {
        width: 100%;
        height: 200px;
        overflow: hidden;
    }

    .project-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .image-placeholder {
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: var(--surface-alt);
        color: var(--text-muted);
        font-size: 0.9rem;
    }

    .project-content {
        padding: 22px;
    }

    .category {
        color: var(--accent);
        font-size: 0.8rem;
        font-weight: 650;
    }

    h3 {
        margin: 10px 0;
        color: var(--text);
        font-size: 1.2rem;
    }

    p {
        color: var(--text-muted);
        font-size: 0.92rem;
        line-height: 1.65;
    }

    .technologies {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 18px;
    }

    .technologies span {
        background: var(--surface-alt);
        color: var(--text-muted);
        padding: 6px 10px;
        border-radius: 6px;
        font-size: 0.78rem;
    }

    .project-links {
        display: flex;
        gap: 18px;
        margin-top: 20px;
    }

    .project-links a {
        color: var(--accent);
        text-decoration: none;
        font-size: 0.9rem;
        font-weight: 600;
    }

    .project-links a:hover {
        text-decoration: underline;
    }
</style>
