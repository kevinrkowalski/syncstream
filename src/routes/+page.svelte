<script lang="ts">
  import { invoke } from "@tauri-apps/api/core";
  import { onMount } from "svelte";
  import type { Artist, Artists } from "../types/api";
  import { getContent } from "../helpers/helpers";
    import { goto } from "$app/navigation";

  let artists: Artists | null = $state(null);


  onMount(async () => {
    try {
      const content = await getContent('Artists/AlbumArtists')
      artists = content
      console.log(content)
    } catch (err) {
      console.warn('error: ', err);
    }
  })

  const handleArtistClick = async (artist: Artist) => {
    console.log(artist)
    goto(`artists/${artist.Id}`)
  }

</script>

<main class="container">
  <aside>
    <h1>SyncStream</h1>
    <ul>
      <li>Artists</li>
      <li>Albumns</li>
      <li>Tracks</li>
    </ul>
  </aside>
  <section>
    <h2>Artists</h2>
    <div class="artists-container">
      {#each artists?.Items as artist}
        <button onclick={() => handleArtistClick(artist)}>
          {artist.Name}
        </button>
      {/each}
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
    padding: var(--container-pad);
    height: 100svh;
    overflow-y: scroll;
  }

  .artists-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;

    button {
      background-color: var(--secondary-bg);
      padding: 1rem;
      border-radius: 100%;
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: var(--text-light);
      border: none;
      font-size: inherit;
      cursor: pointer;
    }
  }

  h1, h2 {
    margin-bottom: 2rem;
  }

</style>
