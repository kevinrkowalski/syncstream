<script lang="ts">
  import type { Artist } from "../types/api";
  import { goto } from "$app/navigation";
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const handleArtistClick = async (artist: Artist) => {
    console.log(artist)
    goto(`artists/${artist.Id}`)
  }

</script>


    <h2>Artists</h2>
    <div class="artists-container">
      {#each data.artists?.Items as artist}
        <button onclick={() => handleArtistClick(artist)}>
          {artist.Name}
        </button>
      {/each}
    </div>

<style>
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

  h2 {
    margin-bottom: 2rem;
  }

</style>
