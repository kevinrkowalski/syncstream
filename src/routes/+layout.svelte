<script lang="ts">
  import '../styles.css';
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';

</script>

<main class="container">
  <aside>
    <h1>SyncStream</h1>
    <hr />
    <nav class="sidebar-nav">
      <ul>
        <li>Artists</li>
        <li>Albums</li>
        <li>Tracks</li>
      </ul>
    </nav>
  </aside>
  <section>
    <nav class="top-nav">
      <button onclick={() => window?.history.back()} aria-label="go back">
        <ChevronLeft />
      </button>
      <button onclick={() => window?.history.forward()} aria-label="go forward">
        <ChevronRight />
      </button>
    </nav>
    <div class="page-content">
      <slot />
    </div>
  </section>
</main>

<style>
  .container {
    display: grid;
    grid-template-columns: minmax(300px, 1fr) 5fr;
    max-height: 100svh;
    overflow: hidden;
  }

  aside {
    background-color: var(--secondary-bg);
    height: 100%;
    padding: var(--container-pad);
  }

  section {
    height: 100svh;
    overflow-y: scroll;
    position: relative;
  }

  .top-nav {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    background-color: var(--primary-bg);
    padding: 1rem var(--container-pad);

    button {
      background-color: var(--secondary-bg);
      color: var(--text-light);
      padding-inline: 0.25rem;
      border-radius: 50%;
      aspect-ratio: 1;
    }
  }

  .sidebar-nav {
    margin-top: 2rem;

    ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
  }

  .page-content {
    padding: 1rem var(--container-pad);
  }

  h1 {
    margin-bottom: 2rem;
  }

  hr {
    opacity: 0.5;
  }

</style>
