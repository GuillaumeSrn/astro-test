import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  try {
    const artists = await getCollection('artists');
    const artistsData = artists.map(artist => ({
      slug: artist.slug,
      title: artist.data.title,
      description: artist.data.description,
      image: artist.data.image
    }));
    
    return new Response(JSON.stringify(artistsData), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Erreur serveur' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};