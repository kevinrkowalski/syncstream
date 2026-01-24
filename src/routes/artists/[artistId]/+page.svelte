<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
  let { albums, artist }  = data
  let artistInfo = artist?.Items?.[0]
  
</script>

<h2>Albums by {artistInfo?.Name}</h2>
{#each albums?.Items as album}
  <p>{album.Name}</p>
{/each}

<style>
  h2 {
    margin-bottom: 1rem;
  }
</style>