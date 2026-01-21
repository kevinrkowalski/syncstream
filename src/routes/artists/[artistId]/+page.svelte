<script lang="ts">
  import { invoke } from "@tauri-apps/api/core";
  import { onMount } from "svelte";
  import type { Artist, Album, Albums } from "../../../types/api";
  import { getContent } from "../../../helpers/helpers";
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

  let albums: Albums | null = $state(null);



  // Can we move this into pages.ts file? probably.
  onMount(async () => {
    try {
      const content = await getContent(`Items?IncludeItemTypes=MusicAlbum&ArtistIds=${data.artistId}&Recursive=true`)
      albums = content
      console.log(content)
    } catch (err) {
      console.warn('error: ', err);
    }
  })

  
</script>

{#each albums?.Items as album}
  <p>{album.Name}</p>
{/each}