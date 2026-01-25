  import { error } from '@sveltejs/kit';
  import type { PageLoad } from './$types';
  import { getContent } from '../helpers/helpers';
  import type { Artists } from '../types/api';


  export const load: PageLoad = async () => {

    let artists: Artists | null = null

    try {
      artists = await getContent(`Items?IncludeItemTypes=MusicArtist&Recursive=true`)
      console.log('artist content: ', artists)
    } catch (err) {
      console.log('error fetcing artists: ', err);
    }

    if (artists === null) {
      error(404, 'Not found');
    }
    
    return {
      artists: artists,
    };
  };