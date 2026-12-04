PERSONAL BALANCE 5.0 — CONNECTED INTELLIGENCE
1. Maak een persoonlijke backup in de oude app. Upload deze NOOIT naar GitHub.
2. Pak ZIP uit. Upload alle rootbestanden naar dezelfde repository en main branch.
3. Maak via Add file > Create new file exact scripts/update.py en plak de inhoud uit het uitgepakte bestand. Doe hetzelfde voor .github/workflows/intelligence.yml (inclusief punt). Als je de mappen al hebt geüpload, sla dit over.
4. Settings > Pages > Build and deployment > Source: GitHub Actions (niet Deploy from a branch).
5. Actions > Connected Intelligence > Run workflow > main > Run workflow. Wacht op groen. Controleer eventueel of Actions is toegestaan in Settings > Actions.
6. Open dezelfde Pages URL in dezelfde browser. Intelligence staat in navigatie. Controleer bronstatus. Bij fouten: Actions > laatste run > logs.
De workflow publiceert elke zes uur een nieuw Pages-artifact. Geen API-sleutel. GitHub kan geplande workflows na 60 dagen inactiviteit uitschakelen; handmatig heractiveren.
Admin Center beheert lokale voorkeuren, eigen CORS-compatibele RSS-bronnen, feitjes en verversing. Voor serverbronnen wijzig sources.json in GitHub; dit is publieke configuratie. Geen online accounts of synchronisatie. Nieuws is niet geverifieerd. Spoilerfilter verbergt koppen, niet externe artikelen. Wikipedia zoekresultaten zijn Engelstalig en kunnen spoilers bevatten. Geen automatische AI-samenvattingen.
Persoonlijke gegevens blijven in bestaande pb1 browseropslag; geen upload naar server. Zoektermen en eigen RSS-verzoeken gaan naar externe bronnen. Geen gevoelige zoektermen gebruiken.
