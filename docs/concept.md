# 🍄 Shrooms — App Concept

**Tagline**: *Coordinati. Incontrati. Sparisce tutto.*

---

## Il nome

**Shrooms** contiene tutto:
- **shroom** — il fungo, il micelio, connessioni sotterranee e silenziose
- **room** — la stanza effimera dove avviene la negoziazione dell'incontro
- **sh...** — silenzio, discrezione, nessuna traccia

Il micelio è la rete invisibile che connette i funghi sotto terra: potente, silenziosa, che non lascia tracce in superficie. È la metafora perfetta per questa app.

---

## Il concept

**Shrooms è un'app per coordinare incontri reali, solo tra persone che già si conoscono, senza lasciare tracce messaggistiche.**

Niente chat, niente testo libero, niente cronologia. Solo coordinate, orario e tag strutturati — e poi tutto sparisce.

### Perché esiste

Le app di messaggistica, le app di dating, le piattaforme di vendita lasciano tutte traccia del coordinamento: chat, storia, numero di telefono. Shrooms è il layer di coordinamento per il momento specifico dell'incontro fisico: *strutturalmente innocuo*, non "meno tracce" ma "tracce che non possono essere compromettenti" — perché il protocollo non ammette contenuto testuale libero.

### Principio guida: zero discoverability

Shrooms **non** è un'app per conoscere persone nuove. Non esiste ricerca, matching o profilo pubblico. Ci si aggiunge solo di persona tramite QR code o tramite un codice a 6 cifre scambiato su un canale esterno. Questa restrizione è core: elimina alla radice i problemi di moderazione, abusi e trust tra sconosciuti.

### Casi d'uso

- **Incontri privati** tra persone che già si conoscono e vogliono coordinarsi senza lasciare conversazioni compromettenti
- **Professionisti che richiedono discrezione** — giornalisti, avvocati, consulenti con fonti — coordinamento con contatti esistenti
- **Appuntamenti personali** dove non si vuole che nulla del coordinamento sopravviva nel telefono

---

## Come funziona

### 1. Onboarding e identità

- Download app → scelta cappello funghetto (colore, espressione, accessorio)
- Generazione automatica di keypair criptografico on-device
- Visualizzazione della **seed phrase a 12 parole** (BIP-39) — tasto "copia" disabilitato, scrittura manuale forzata
- Verifica: inserire 3 parole casuali (es. #3, #7, #11)
- Seconda verifica dopo 24h per catturare chi non l'ha scritta davvero
- Backup cifrato opzionale verso iCloud/Drive con passphrase aggiuntiva

Il funghetto pixel art è l'unica identità visibile. Niente nome reale, niente foto, niente email. L'identità tecnica è la chiave pubblica.

### 2. Login

- Apertura app → biometrico (Face ID / Touch ID / fingerprint)
- Fallback PIN 6 cifre
- Tier Stealth: **duress PIN** — un PIN alternativo apre una versione decoy (app vuota, contatti finti)
- Auto-lock configurabile (immediate / 30s / 2min / 10min)

### 3. Pairing contatti (solo due canali, zero ricerca)

- **QR code**: mostrato sul telefono e scansionato dall'altra parte. Contiene chiave pubblica + nonce monouso + expiry 10 min
- **Codice 6 cifre**: generato dal server, valido 10 min, trasferibile via qualsiasi canale esterno (voce, sms, app di terze parti)

Dopo lo scambio i due dispositivi completano handshake X25519 e derivano una chiave condivisa di sessione. Non esiste altro modo di aggiungere contatti.

Limite **free tier: max 3 contatti**. Plus/Stealth: illimitati.

### 4. La home

- Il proprio funghetto al centro
- Lista contatti (funghetti con colore diverso) con indicatori di stato (online, offline, vuole incontrarsi)
- Notifiche di richiesta: il funghetto del richiedente rimbalza e manda cuoricini
- Sfondo dark (#0d0d1a) con accenti viola/rosa

### 5. La Stanza — negoziazione dell'incontro

Quando uno dei due contatti propone un incontro si apre una **stanza effimera** con ID random a 4 caratteri (es. `#K7M2`).

La stanza contiene:
- I due funghetti animati uno di fronte all'altro
- Un timer di scadenza (24h, poi auto-distruzione)
- Tre blocchi negoziabili: **luogo**, **orario**, **tag**

#### Flusso di negoziazione

1. **Chi propone** imposta luogo + orario + fino a 6 tag
2. **Chi riceve** vede la proposta con mappa + tag e può:
   - **Accettare** → incontro confermato
   - **Controproporre** → modifica luogo, orario o tag
3. Si alternano proposte finché uno dei due accetta
4. Max 3 giri di controproposte per parte, poi chiusura forzata

Zero testo libero a livello protocollare.

#### Il luogo

Input ibrido: ricerca indirizzo testuale sopra una mappa (autocomplete tipo "Via Roma 12, Milano") che riposiziona il pin. Il testo digitato non viene mai salvato — serve solo a posizionare il pin GPS, che è l'unico dato memorizzato (cifrato E2E).

#### L'orario

Slot temporali selezionabili: 4 slot affiancati nella proposta. Precisione al quarto d'ora.

#### Le note — sistema tag strutturati

Invece di testo libero, un vocabolario chiuso di ~60 glifi organizzati per categoria. Selezione **max 6 tag per stanza**.

**Trasporto**: 🚗 auto · 🏍️ moto · 🚲 bici · 🚶 a piedi · 🚇 metro · 🚕 taxi · 🚌 bus

**Accesso**: 🚪 ingresso principale · 🏠 ingresso sul retro · 🅿️ parcheggio disponibile · 🛗 ascensore · 🔔 suona il citofono · 🚫🔔 non suonare

**Vestito / dress code**: 👔 formale · 👕 casual · 👗 elegante · 🩱 sportivo · 🧥 pesante

**Colori di riconoscimento**: 🔴 · 🔵 · ⚫ · ⚪ · 🟢 · 🟡

**Logistica**: 🤫 massima discrezione · 🧍 vengo da solo · 👥 non sono solo · ⏱️ potrei essere in ritardo · ⚡ fai in fretta · 🕯️ atmosfera calma

**Cose da portare**: 🍷 vino · 🎁 regalo · 💰 contanti · 🌹 fiori · 🍫 dolcetti · ❌ non portare niente

**Meteo / contesto**: ☔ porta ombrello · ☀️ giornata luminosa · ❄️ neve / fa freddo · 🌨️ nevica · 🌧️ pioggia · 💨 vento

**Stato d'animo / intenzione**: 💗 romantico · 🔥 intenso · 🍽️ solo cena · 💆 rilassato · 🎭 discreto

**Numeri (1–10)**: 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟

I numeri sono **modificatori componibili** che si abbinano ad altri tag. Esempi:

- 🍷 + 2️⃣ = "porto 2 bottiglie"
- ⏱️ + 1️⃣ + 5️⃣ = "in ritardo di 15 minuti"
- 🏠 + 4️⃣ = "quarto piano"
- 🕯️ + 🔟 = "ho circa 10 minuti"

Componendo 6 tag su ~60 disponibili si ottengono decine di milioni di combinazioni uniche, sufficienti a coprire praticamente qualsiasi sfumatura di un invito, senza mai scrivere testo. Bonus: l'app è nativamente multilingua — solo le label UI vanno tradotte, il contenuto tag è universale.

### 6. Conferma e auto-delete

Alla conferma finale:
- Entrambe le parti firmano il messaggio con la propria chiave privata
- La stanza confermata rimane visibile da 2h prima dell'orario fino a 30 min dopo
- Poi: auto-wipe locale al prossimo boot dell'app
- Record server cancellato 24h dopo la conferma
- "Wipe anticipato" disponibile in qualsiasi momento → distrugge entrambe le copie

Tier Stealth: auto-wipe aggressivo 5 min dopo l'orario previsto.

---

## I personaggi — funghetti pixel art

Stile **Super Mario** classico:
- Cappellone a cupola con 3 pois bianchi
- Faccina crema con occhietti 2x2 pixel, guancette rosa
- Piedini sotto
- Animazione rimbalzo continuo

Ogni utente sceglie colore del cappello, espressione degli occhi e accessorio alla registrazione. Quella combinazione è l'identificativo visivo permanente.

---

## Specifiche tecniche

### Identità e crittografia

- Keypair on-device: **Ed25519** per firma, **X25519** per scambio chiavi
- Storage: Secure Enclave (iOS) / Keystore (Android), non esportabile
- Seed phrase: 12 parole BIP-39 derivate dalla chiave
- Libreria: **libsodium/NaCl**
- Cifratura payload stanza: **AES-256-GCM** con chiave di sessione derivata dal keypair condiviso
- Tutto il traffico che tocca il server è cifrato end-to-end: il server vede solo ciphertext

### Sicurezza runtime

- **Screenshot detection**: notifica istantanea all'altra parte "💥 screenshot"
- **Screen recording**: rilevato, notificato, contenuto oscurato durante la registrazione
- **App in background / switcher**: la view è sostituita da splash neutra (funghetto su sfondo nero, zero dettagli)
- **Watermark diagonale** sulla stanza: "🍄<nickname>" opacity 0.08 — disincentivo sociale contro screenshot da parte dell'altro contatto
- **Panic wipe** (tier Stealth): gesture configurabile (shake 3x / 5 tap sul logo / shortcut Siri) → wipe istantaneo di tutte le stanze + logout
- **Wipe locale dopo 5 PIN errati** (tier Stealth, opt-in)

### Notifiche push

Payload totalmente opaco — solo emoji + colore:

| Colore | Evento |
|---|---|
| 🟢 verde | nuova richiesta di incontro |
| 🟡 giallo | controproposta ricevuta |
| 🔴 rosso | incontro confermato |
| 🔵 blu | reminder 30 min prima |
| ⚪ grigio | stanza scaduta |

Il nome dell'app è sempre visibile in notifica (vincolo di sistema iOS/Android):
- Tier Free/Plus: "Shrooms · 🟢"
- Tier Stealth: **alternate app icon** con bundle travestito ("Calcolatrice", "Note", "Meteo") → "Calcolatrice · 🟢"
- Tier Stealth: schedulazione oraria (es. "non consegnare tra le 22:00 e le 7:00") + modalità totalmente silente (solo badge)

### Data model server — minimo assoluto

**Memorizzato**:
- `public_key`, `push_token` (cifrato), `created_at`, `last_seen` arrotondato al giorno
- Coppie di public_key dei contatti pair-ati
- Ciphertext delle stanze con TTL + timestamp creazione

**Non memorizzato**:
- Email, numero di telefono
- IP persistenti (log ruotati 24h)
- Contenuto stanze in chiaro (impossibile — E2E encryption)
- Orari precisi di utilizzo (solo aggregati anonimi)
- Geolocation utente (il pin è dentro il ciphertext, illeggibile al server)

### Stack tecnico

- **Frontend**: React Native + libsodium.js (iOS + Android, condivisione codice)
- **Backend**: Node.js + Socket.io + Redis (stanze effimere con TTL) + PostgreSQL (account + pairing)
- **Crypto**: libsodium (Ed25519, X25519, XSalsa20-Poly1305, BLAKE2b)
- **Push**: APNs (iOS) + FCM (Android), payload opaco
- **Mappe**: OpenStreetMap + Leaflet (no Google Maps → no tracking lato Google)
- **Hosting**: Unione Europea (GDPR standard)

---

## Modello di business

Tre tier. Free gratuito ma limitato, due tier paid con valore crescente sulla privacy.

### Free
- Funghetto base (colori/espressioni/accessori standard)
- Max **3 contatti**
- Stanze illimitate
- Auto-delete standard

### Shrooms Plus — €4,99/mese o €39,99/anno
- Contatti illimitati
- Tutti i cosmetici funghetto (cappelli premium, accessori rari, colori esclusivi)
- Espressioni aggiuntive
- Supporto prioritario (nei limiti dell'anonimato)

### Shrooms Stealth — €9,99/mese o €79,99/anno
Tutto Plus, più:
- **Alternate app icon** (travestimento calcolatrice / meteo / note)
- **Duress PIN** / modalità decoy
- **Panic wipe** (gesture configurabile)
- Notifiche totalmente opache e schedulabili per orario
- Auto-wipe aggressivo (5 min dopo incontro)
- Nasconde l'app dalla schermata Recenti
- Wipe locale automatico dopo 5 PIN errati

---

## Differenziatori chiave

| Feature | Shrooms | Signal | WhatsApp | App dating |
|---|---|---|---|---|
| Zero testo libero | ✅ | ❌ | ❌ | ❌ |
| Zero cronologia | ✅ | parziale | ❌ | ❌ |
| Nessun numero/email reale | ✅ | ❌ | ❌ | parziale |
| Auto-eliminazione totale | ✅ | parziale | ❌ | ❌ |
| Solo coordinate + tag | ✅ | ❌ | ❌ | ❌ |
| Zero discoverability | ✅ | ✅ | ❌ | ❌ |
| App masking | ✅ (Stealth) | ❌ | ❌ | ❌ |
| Duress PIN | ✅ (Stealth) | ❌ | ❌ | ❌ |

---

## Identità e palette

- **Nome**: Shrooms
- **Tagline**: *Coordinati. Incontrati. Sparisce tutto.*
- **Logo**: funghetto pixel art stile Mario
- **Palette**: dark (#0d0d1a) con accenti viola/rosa
- **Font**: monospace per i codici, sans per l'interfaccia

---

## Specifiche pixel art — il funghetto

### Struttura SVG
Il funghetto è disegnato su una griglia **16x16 pixel**, renderizzato con `image-rendering: pixelated` per mantenere i bordi netti. Nella UI viene scalato a multipli interi (64x64, 72x72, 128x128) per non perdere la nitidezza pixel art.

### Anatomia (coordinate griglia 16x16)

```
CAPPELLO (righe 0-8):
- Riga 0: outline top, x=5 w=6 (centro stretto)
- Riga 1: outline scalini sx x=3 w=2, dx x=9 w=2
- Riga 2: outline scalini sx x=1 w=2, dx x=13 w=2
- Righe 3-7: lati verticali x=0 w=1 e x=15 w=1
- Riga 8: base cappello piatta, x=0 w=16 (linea nera continua)
- Fill cappello: stesso percorso outline, colore variabile
- Highlight: striscia chiara top-left (opacity 0.6-0.9)
- 3 pois bianchi: sx (x=2,y=4 w=3 h=3), centro (x=7,y=3 w=4 h=4), dx (x=11,y=4 w=3 h=3)

FACCIA (righe 8-14):
- Outline rettangolo: top x=2 w=12, lati x=1/x=14 h=5, bottom x=2 w=12
- Fill crema: x=2 y=9 w=12 h=5, colore #f5e8c0
- Occhi 2x2 pixel: sx x=4 y=10, dx x=10 y=10, colore #111
- Riflesso occhi: 1x1 bianco top-left di ogni occhio
- Guancette: 2x2 rosa #f08090 opacity 0.6, sx x=2 y=11, dx x=12 y=11
- Sorriso: linea x=5 y=12 w=6 opacity 0.4

PIEDINI (righe 14-15):
- Outline: x=3,y=14 w=4 + x=9,y=14 w=4 (top piedini)
- Outline: x=2,y=15 w=5 + x=9,y=15 w=5 (base piedini)
- Fill crema: x=3,y=15 w=3 + x=10,y=15 w=3
```

### Colori cappello disponibili

| Nome | Colore base | Highlight | Uso |
|---|---|---|---|
| Rosso | `#e03020` | `#ff6050` | default / "tu" |
| Rosa | `#e0508a` | `#f890c0` | luna |
| Blu | `#5080d0` | `#90c0f8` | rex |
| Giallo | `#d0a010` | `#f8d840` | byte |
| Verde | `#40a830` | `#80e050` | — |
| Viola | `#8050c0` | `#c090f0` | — |
| Ciano | `#40b8c0` | `#80e8f0` | — |
| Nero | `#303030` | `#707070` | — |

### Colori fissi (non modificabili)
- Outline generale: `#111111`
- Pois: `white`
- Fill faccia: `#f5e8c0`
- Occhi: `#111111`
- Riflesso occhi: `white` opacity 0.8
- Guancette: `#f08090` opacity 0.6

### Espressioni occhi

| Espressione | Occhio sinistro | Occhio destro |
|---|---|---|
| Normale | x=4 y=10 w=2 h=2 | x=10 y=10 w=2 h=2 |
| Felice | x=3 y=11 w=4 h=1 | x=9 y=11 w=4 h=1 |
| Assonnato | x=3 y=11 w=3 h=1 | x=10 y=11 w=3 h=1 |
| Amore | x=3 y=10 w=3 h=3 fill=`#cc2040` | x=10 y=10 w=3 h=3 fill=`#cc2040` |

### Accessori (layer sovrapposto, g#acc-layer)
Gli accessori vengono aggiunti come gruppo SVG sopra il cappello, con coordinate negative (y negativi) per posizionarsi sopra la riga 0.

- **Corona** `👑`: rettangoli gialli `#f0c020` con gemme rosse `#e04040`, y da -4 a +1
- **Cappello** `🎩`: rettangolo nero con fascia rossa, y da -3 a 0
- **Fiocco** `🎀`: due rettangoli rosa `#f040a0`, y da -1 a +2
- **Occhiali** `🕶️`: due rettangoli neri con lente colorata `#60d0f0`, y=5 h=2, ponte centrale

### Animazione
```css
@keyframes bounce {
  0%, 100% { transform: translateY(0) }
  50%       { transform: translateY(-7px) }
}
.funghetto { animation: bounce 2s ease-in-out infinite; }
```
Ogni funghetto ha un `animation-delay` diverso (0s, 0.3s, 0.6s, 0.9s) per evitare che rimbalzino tutti in sincrono.

---

## Specifiche interfaccia — design system

### Palette colori UI

| Ruolo | Colore | Uso |
|---|---|---|
| Background app | `#0d0d1a` | sfondo principale scuro |
| Background card | `#13132a` | card, blocchi interni |
| Background elemento | `#1f1f3a` | bottoni inattivi, slot orario |
| Bordo sottile | `#2a2a4a` | separatori, outline card |
| Accent viola | `#7c3aed` | brand color principale |
| Testo viola chiaro | `#a78bfa` | header, label app |
| Accent rosa | `#e0508a` | personaggio luna, notifiche |
| Verde conferma | `#4ade80` | stato concordato, conferma |
| Rosso timer | `#f472b6` | countdown, urgenza |
| Testo principale | `#e5e7eb` | testo leggibile su dark |
| Testo secondario | `#9ca3af` | label, descrizioni |
| Testo muted | `#6b7280` | placeholder, hint |
| Testo inattivo | `#4b5563` | elementi disabilitati |

### Header stanza
```
altezza: 40px
background: #13132a
border-bottom: 0.5px solid #2a2a4a
left: nome stanza (font monospace, colore #a78bfa, letter-spacing 2px, size 11px)
right: timer countdown (colore #f472b6, monospace)
```

### Blocco negoziazione (luogo / orario / tag)
```
background: #13132a
border-radius: 10px
padding: 10px 12px
border default: 0.5px solid #2a2a4a
border attivo (luna propone): 1px solid #e0508a
border concordato: 0.5px solid #2a2a4a + badge verde "✓ concordato"
```

### Slot orario
```
4 slot affiancati, flex gap 6px
slot default:    background #1f1f3a, border 0.5px solid #2a2a4a
slot proposta A: background #3a0a20, border 1px solid #e03020 (chi propone = rosso)
slot proposta B: background #2a0818, border 1px solid #e0508a (luna = rosa)
slot selezionato: background #1a3a18, border 1px solid #4ade80 (verde = ok)
testo orario: 12px font-weight 500
testo label: 8px colore muted
```

### Mini mappa
```
height: 60px
background: #1a1a2e con griglia stradale simulata in SVG
colore strade: #374151 opacity 0.5
colore edifici: #3b82f6 opacity 0.4
colore parchi: #6ee7b7 opacity 0.3
pin: cerchio #7c3aed + triangolo sotto + cerchio bianco interno
label posizione: background rgba(0,0,0,0.5), border-radius 4px, font 9px
input indirizzo (sopra mappa): background #1f1f3a, border 0.5px solid #2a2a4a,
  font 11px, placeholder "cerca indirizzo...", autocomplete inline
```

### Selettore tag
```
display: flex gap 6px flex-wrap
categorie in header orizzontale scrollabile (trasporto, accesso, vestito, ...)
tag attivo:   font-size 18px, background #3a0a20, border 1px solid #e03020, opacity 1
tag inattivo: font-size 18px, background #1f1f3a, border 0.5px solid #374151, opacity 0.5
max 6 attivi contemporaneamente (contatore visibile in alto a destra)
numeri: posizionabili adiacenti al tag che modificano, con small badge "×N"
```

### Bottone conferma
```
stato disabilitato: background #1f1f3a, border 0.5px solid #374151, opacity 0.45
stato attivo:       background #7c3aed, border none, opacity 1
testo: font-size 12px font-weight 500
```

### Schermata confermato
```
due funghetti affiancati con due frecce parallele opposte al centro (⇄) — simbolo di connessione
freccia superiore (da te verso il contatto): colore #a78bfa (viola), stroke-width 2
freccia inferiore (dal contatto verso di te): colore #e0508a (rosa), stroke-width 2
animazione pulse leggero (scale 1 ↔ 1.15, 1.6s ease-in-out infinite)
card dettagli: background #13132a, border-radius 12px
righe: luogo / orario / tag / codice / scade
codice: font monospace, colore #f472b6
messaggio finale: "questa stanza sparirà automaticamente dopo l'incontro — zero tracce"
colore testo messaggio: #4b5563 (volutamente muted, quasi nascosto)
```

### Tipografia
```
font principale: system sans-serif (var(--font-sans))
font codici/timer: monospace
size header label: 11px, letter-spacing 2px
size testo card: 11-12px
size label sezione: 9px, letter-spacing 1px, colore #6b7280
size orario: 12px font-weight 500
size badge: 9px
```

### Animazioni UI
```css
/* ping notifica sul funghetto */
@keyframes ping {
  0%   { transform: scale(1); opacity: 1 }
  100% { transform: scale(2.2); opacity: 0 }
}

/* entrata schermata conferma */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px) }
  to   { opacity: 1; transform: translateY(0) }
}

/* lampeggio testo "luna sta modificando" */
@keyframes pulse {
  0%, 100% { opacity: 1 }
  50%       { opacity: 0.5 }
}
```

---

## Cosa resta da definire

- **Branding e go-to-market**: come posizionare il prodotto pubblicamente (generico "private meetups" vs più trasparente sul caso d'uso principale)
- **Modello di pagamento in-app**: Apple IAP / Google Play Billing standard (15-30% di commissione), oppure Stripe web per aggirarle (meno comodo, meno viralità)
- **Jurisdiction server specifica all'interno dell'UE**: Germania, Olanda, Francia hanno trade-off diversi su privacy/costi/latenza
- **Lingue di lancio**: IT + EN al go-live, poi espansione
- **Canale di report abuse**: anche con zero discoverability, serve un meccanismo per segnalare stalking/harassment da contatto noto mantenendo l'anonimato di chi segnala
- **Contenuto esatto del vocabolario tag**: i ~60 glifi vanno validati con user testing, potrebbero ridursi o espandersi in base all'uso reale
- **Strategia anti-jailbreak**: su device rootati/jailbroken il Secure Enclave è aggirabile — decidere se bloccare l'app su quei dispositivi
