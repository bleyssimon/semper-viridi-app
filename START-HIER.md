# Semper Viridi v3.11 – Login geslaagd, nu online zetten

Je Supabase-login is getest. De 18 tabellen staan al in je project. **Je hoeft géén SQL meer uit te voeren.**

## Wat zit erin?

- De volledige Semper Viridi bedrijfsapp, met klanten, werven, werfdelen, agenda, deadlines, werkbonnen, artikelen, machines en factuurconcepten.
- Een Express-server die ingelogde gebruikers valideert via Supabase Auth.
- Veilig online opslaan in de bestaande tabel `business_state` met `revision`-controle, zodat twee toestellen elkaars wijzigingen niet stilzwijgend overschrijven.
- Automatische vernieuwing van een verlopen inlogsessie zolang het tabblad openstaat. Bij sluiten of opnieuw laden moet je voor deze versie opnieuw inloggen.
- De Microsoft/Dexxter-verzending staat **uit** totdat we die apart configureren en testen.

**Let op:** de andere, genormaliseerde tabellen zijn al in Supabase aangemaakt maar de app gebruikt voorlopig alleen `business_state`. De overstap naar afzonderlijke tabellen gebeurt later zonder een grote-bang migratie.

## Voor je live gaat: maak hosting aan

We kiezen Render Web Service omdat dit pakket een Node/Express-server bevat.

1. Maak een **private** GitHub-repository `semper-viridi-app` aan.
2. Pak de ZIP uit en upload alle bestanden van de map `semper-viridi-v3.11` naar de hoofdmap van die repository. Upload **nooit** een `.env` met echte sleutels.
3. Open https://dashboard.render.com, kies **New > Web Service**, verbind die repository.
4. Runtime: Node. Build command: `npm install --omit=dev`. Start command: `npm start`.
5. Bij **Environment** voeg je toe:

| Naam | Waarde | Gevoelig? |
|---|---|---|
| `SUPABASE_URL` | `https://<project-id>.supabase.co` (zonder `/rest/v1/`) | Nee |
| `SUPABASE_ANON_KEY` | `sb_publishable_...` uit Supabase > API Keys | Nee, maar toch niet publiek hoeven delen |
| `SUPABASE_SERVICE_ROLE_KEY` | `sb_secret_...` uit Supabase > API Keys (of legacy `service_role`) | **JA – alleen in Render!** |
| `ALLOWED_USER_EMAIL` | `info@semperviridi.be` | Nee |
| `ENABLE_DEXXTER_SEND` | `false` | Nee |

De overige Azure-velden mogen leeg blijven totdat de factuurverzending wordt geïnstalleerd. Voor de normale databasewerking zijn ze niet nodig.

6. Klik **Create Web Service** of **Deploy**. Wanneer Render klaar is, open je `https://<naam>.onrender.com/api/health` en controleer je `cloudConfigured: true`.
7. Open de URL zonder `/api/health`. De app toont **Online database beschikbaar**. Meld je aan met `info@semperviridi.be` en het app-wachtwoord dat je hebt getest.
8. Maak een **fictieve klant** aan, vernieuw de gegevens met `Instellingen > Ververs gegevens`, en open dezelfde app op je telefoon met dezelfde login. De klant moet zichtbaar zijn.
9. Maak vóór het importeren van echte werkbonnen een JSON-back-up van v3.10. Import kan via **Instellingen > Importeer back-up**; die actie vervangt gegevens, dus test eerst met een lege database.

## Veiligheid – belangrijke waarschuwingen

- Stuur nooit het databasewachtwoord, een secret-/service-role-sleutel of je Microsoft-wachtwoord via chat of e-mail.
- Zet de GitHub-repository **privé**. Ook privé is geen vervanging voor het geheim houden van sleutels; gebruik de Environment-instellingen van Render.
- Supabase SQL Editor `02_controle.sql` test de inrichting van tabellen. Test daarnaast RLS en de servertoegang vóór echte bedrijfsgegevens.
- Opnieuw laden of sluiten meldt je voor deze versie af. De app bewaart de sessie bewust niet in localStorage.
- Dit is een test-/pilotversie. Voor dagelijks bedrijfsgebruik zijn automatische back-ups, toegangslogs, hersteltests en controle van de factuurworkflow nodig.
- Je hebt `app.semperviridi.be` nog niet nodig. Test eerst op de unieke HTTPS-URL van Render; daarna kunnen we een eigen subdomein koppelen.
- Zet de **Supabase Site URL** pas om zodra er een correct werkende login-redirectpagina is. Voor de huidige wachtwoordlogin is dat niet nodig.

## Controlepunten

- `https://<jouw-render-host>/api/health` geeft `status: ok` en `cloudConfigured: true`.
- Een fout wachtwoord geeft geen toegang.
- Bij twee tabs met dezelfde data: de tweede wijziging krijgt een foutmelding en overschrijft niet stilzwijgend de eerste.
- Werkbon met interne cementkosten: wordt opgenomen in projectkosten maar niet in factuurconcept.
- Dexxter-mail is uitgeschakeld.

## Problemen

- **Online database niet geconfigureerd**: controleer `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` in Render (geen `/rest/v1/` bij URL).
- **Aanmelden lukt, maar opslaan niet**: de SQL-functie `update_business_state` ontbreekt of de server-sleutel is niet goed ingesteld.
- **`401`**: log opnieuw in en controleer `ALLOWED_USER_EMAIL`.
- **`409`**: gegevens zijn op een ander toestel aangepast. Ververs gegevens; pas je wijziging opnieuw toe.
- **`503`**: servervariabelen ontbreken. Controleer Render-deploylogs.

Opmerking: het bestaande `sql/001_database.sql` is bewust uit deze ZIP verwijderd. Gebruik uitsluitend de reeds uitgevoerde Supabase-installatie uit de vorige stap.

## Kwekerij-assistent activeren (optioneel)
De functie is standaard uitgeschakeld. Maak in de OpenAI API-platformomgeving een project met facturatie en een project-API-sleutel aan. Voeg bij je bestaande Render **Web Service** onder Environment de variabelen `OPENAI_API_KEY` (server-only) en `ENABLE_NURSERY_AI=true` toe. Optioneel `OPENAI_MODEL` (standaard `gpt-6.2-sol`). Start een nieuwe deploy; meld je vervolgens online aan en open Meer → Kwekerij-assistent. Een statische demoversie heeft geen beveiligde server en kan dus geen AI-vragen verzenden.
De API heeft eigen kosten, los van ChatGPT Plus. De assistent verstuurt alleen de getypte vraag, recente chatberichten en optioneel het door jou ingevulde profiel. Geen automatische toegang tot klanten, facturen of bedrijfsgegevens. Gesprekken worden alleen in de actieve sessie bewaard; het profiel kan expliciet in de app worden opgeslagen. Stel gebruiksbewaking en projectbudgetwaarschuwingen in op het API-platform.

### Eerdere ChatGPT-gesprekken als kennisnotities
Exporteer je gegevens vanuit ChatGPT (Instellingen → Gegevensbeheer → Gegevens exporteren), pak de ZIP uit en kies onder Boomkwekerij → Mijn kennisbank → ChatGPT importeren het gesprekken-JSON-bestand. Selecteer een relevant gesprek, controleer en bewerk de tekst en bewaar die als notitie (maximaal 9.000 tekens, 60 notities). De export zelf wordt niet geüpload. Alleen aangevinkte notities (samen maximaal 10.000 tekens) worden bij een AI-vraag meegestuurd. Nieuwe gesprekken in de app kun je via Bewaar gesprek als notitie opslaan. Er is geen automatische ChatGPT-synchronisatie.
