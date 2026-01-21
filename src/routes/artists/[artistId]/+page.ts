  import { error } from '@sveltejs/kit';
  import type { PageLoad } from './$types';


  export const load: PageLoad = ({ params }: any) => {
    if (params.artistId) {
      return {
        artistId: params.artistId
      };
    }

    error(404, 'Not found');
  };