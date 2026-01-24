  import { error } from '@sveltejs/kit';
  import type { PageLoad } from './$types';
  import { getContent } from '../../../helpers/helpers';
  import type { Artists, Albums } from '../../../types/api';


  export const load: PageLoad = async ({ params }: any) => {
    if (params.artistId) {

      let albums: Albums | null = null
      let artist: Artists | null = null

      try {
        albums = await getContent(`Items?IncludeItemTypes=MusicAlbum&ArtistIds=${params.artistId}&Recursive=true`)
        artist = await getContent(`Items?Ids=${params.artistId}`)
        console.log('artist content: ', albums, artist)
      } catch (err) {
        console.log('error fetcing artist albums: ', err);
      }
      
      return {
        artistId: params.artistId,
        artist: artist || null,
        albums: albums || null
      };
    }

    error(404, 'Not found');
  };