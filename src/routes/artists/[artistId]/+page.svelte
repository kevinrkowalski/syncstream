<script lang="ts">
	import { untrack } from 'svelte';
	import type { PageProps } from './$types';
	import { getContent } from '../../../helpers/helpers';
	import type { AlbumArtistItem, AlbumTracks, AudioTrack } from '../../../types/api';

	let { data }: PageProps = $props();

	let { albums, artist } = untrack(() => data);
	let shownAlbum = $state<{ album: AlbumArtistItem; tracks: AudioTrack[] } | null>(null);
	let artistInfo = artist?.Items?.[0] || null;

	const handleAlbumClick = async (id: string) => {
		const response = (await getContent(`Items?ParentId=${id}&IncludeItemTypes=Audio`)) as AlbumTracks;
		const tracks = response?.Items ?? [];
		if (tracks.length === 0) return;
		const first = tracks[0];
		shownAlbum = {
			album: { Name: first.Album ?? first.AlbumArtist ?? 'Album', Id: first.AlbumId ?? id },
			tracks
		};
	}

</script>

{#if artistInfo?.Name}
  <h2>Albums by {artistInfo?.Name}</h2>
{/if}

{#if albums?.Items && albums?.Items?.length >= 1}
  <ul>
    {#each albums?.Items as album (album.Id)}
      <li>
        <button type="button" onclick={() => handleAlbumClick(album.Id)}>{album.Name}</button>
      </li>
    {/each}
  </ul>
{/if}

{#if shownAlbum}
  <section>
    <h3>{shownAlbum.album.Name}</h3>
    <ul>
      {#each shownAlbum.tracks as track (track.Id)}
        {@const trackNumber = track.IndexNumber ?? null}
        <li>
          {#if trackNumber}
           {trackNumber}. 
          {/if}
          {track.Name}
        </li>
      {/each}
    </ul>
  </section>
{/if}


<style>
  h2 {
    margin-bottom: 1rem;
  }

  ul {
    list-style-type: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  button {
    color: inherit;
    background-color: transparent;
    font-size: inherit;
  }

  section {
    margin-top: 1.5rem;
  }

  section ul {
    margin-top: 0.5rem;
  }
</style>