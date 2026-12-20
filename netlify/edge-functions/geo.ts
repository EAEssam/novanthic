// Renvoie le pays du visiteur (d'après son adresse IP, fourni par Netlify).
// Rien n'est enregistré : le site s'en sert seulement pour choisir la langue et la devise.
export default async (_req: Request, context: any) =>
  new Response(JSON.stringify({ country: context?.geo?.country?.code || "" }), {
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export const config = { path: "/geo", onError: "bypass" };
