# JobAI su Render
Carica questi file nella root del repository (sostituisci index.html).
Crea o modifica il servizio Render come Web Service Node, non Static Site.
Build Command: npm install
Start Command: npm start
Node 20 o superiore. Render imposta PORT automaticamente.
Apri l'URL del servizio e prova /api/jobs-proxy?url=https%3A%2F%2Fwww.themuse.com%2Fapi%2Fpublic%2Fjobs%3Fpage%3D1
Il proxy è per richieste GET alle sorgenti elencate. Non risolve eventuali limiti o errori delle API esterne. Il timeout frontend originale resta 4,5 secondi. Il fallback CV senza chiave Gemini resta invariato; la chiave è facoltativa per il parser locale. Non inserire chiavi segrete nel frontend.
