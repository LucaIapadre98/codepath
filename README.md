
# Cyber Security Monitoring

## 1. Struttura del progetto: file e descrizione

Il progetto Cyber Security Monitoring è un'applicazione web progettata per rappresentare una dashboard di monitoraggio della sicurezza informatica.

La struttura principale è organizzata nel seguente modo:

```text
Cyber-Security-Monitoring/
│
├── index.html
├── package.json
├── vite.config.js
│
└── src/
    ├── main.jsx
    ├── App.jsx
    │
    ├── css/
    │   └── style.css
    │
    └── js/
        └── utils.js
```

### Descrizione dei file

| File | Descrizione |
|---|---|
| `index.html` | Documento HTML principale. Contiene l'elemento root nel quale viene caricata l'applicazione React. |
| `package.json` | Contiene le dipendenze, le informazioni del progetto e gli script per avviare e compilare l'applicazione. |
| `vite.config.js` | Configura Vite, lo strumento utilizzato per lo sviluppo e la build del frontend. |
| `main.jsx` | Punto di ingresso di React. Inizializza l'applicazione e importa il foglio di stile principale. |
| `App.jsx` | Componente principale. Gestisce la dashboard, i dati visualizzati, gli eventi e le interazioni dell'interfaccia. |
| `style.css` | Contiene gli stili grafici: colori, layout, sidebar, tabelle, grafici e responsive design. |
| `utils.js` | File destinato a contenere funzioni di utilità condivise tra i componenti. |

### Componenti principali presenti in App.jsx

- **Sidebar:** gestisce la navigazione tra le sezioni della dashboard.
- **Header:** mostra lo stato del monitoraggio e le informazioni dell'utente.
- **MetricCard:** visualizza gli indicatori principali della sicurezza.
- **ActivityChart:** rappresenta graficamente l'andamento degli eventi.
- **SeverityPanel:** mostra la distribuzione degli eventi in base alla gravità.
- **EventsTable:** visualizza gli eventi rilevati e permette di cercarli e filtrarli.
- **SystemsPanel:** mostra i dispositivi monitorati e il relativo stato.

---

## 2. Di cosa si occupa l'applicazione

Cyber Security Monitoring è una dashboard dedicata al monitoraggio e alla consultazione dello stato di sicurezza di un'infrastruttura informatica.

L'obiettivo è raccogliere e rappresentare informazioni relative agli eventi di sicurezza, ai dispositivi monitorati e alle possibili anomalie.

### Funzionalità principali

**1. Security Overview**

Fornisce una panoramica generale della situazione attraverso indicatori come:

- Total Security Events: numero complessivo degli eventi.
- Active Threats: numero di minacce attive.
- Monitored Devices: dispositivi monitorati.
- System Availability: disponibilità dei sistemi.

**2. Threat Detection**

Permette di consultare gli eventi classificati in base al livello di gravità:

- Critical
- High
- Medium
- Low

**3. Network Monitor**

Sezione dedicata alla consultazione dello stato della rete e delle informazioni relative ai dispositivi collegati.

**4. System Monitor**

Consente di visualizzare i sistemi monitorati e il loro stato operativo.

**5. Logs & Events**

Raccoglie gli eventi registrati e permette di effettuare ricerche e filtri per individuare quelli di interesse.

**6. Reports**

Sezione prevista per la consultazione di report e riepiloghi delle attività di monitoraggio.

**7. Settings**

Sezione dedicata alle impostazioni dell'applicazione.

### Obiettivo applicativo

L'obiettivo è realizzare un'interfaccia centralizzata che consenta di:

- Tenere sotto controllo gli eventi di sicurezza.
- Individuare situazioni potenzialmente anomale.
- Consultare il livello di gravità degli eventi.
- Monitorare lo stato dei dispositivi.
- Consultare lo storico delle attività.
- Avere una visione generale dello stato dell'infrastruttura.

**Nota sullo stato attuale:** la dashboard utilizza dati simulati (mock data). Le funzionalità grafiche e le interazioni frontend non costituiscono ancora un sistema di monitoraggio collegato a infrastrutture reali.

---

## 3. Collegamenti tra i file e le componenti

L'applicazione utilizza React per la gestione dell'interfaccia e Vite come ambiente di sviluppo.

Il flusso di caricamento è il seguente:

```text
index.html
    |
    v
src/main.jsx
    |
    |--- Importa App.jsx
    |
    |--- Importa css/style.css
    |
    v
src/App.jsx
    |
    |--- Sidebar
    |--- Header
    |--- MetricCard
    |--- ActivityChart
    |--- SeverityPanel
    |--- EventsTable
    |--- SystemsPanel
    |
    v
Dashboard visualizzata nel browser
```

### Collegamento tra i file

**index.html → main.jsx**

Il file HTML contiene l'elemento `root` e richiama `main.jsx`, che avvia React.

**main.jsx → App.jsx**

Il file `main.jsx` importa il componente principale:

```jsx
import App from "./App.jsx";
```

Successivamente lo renderizza all'interno dell'elemento HTML `root`.

**main.jsx → style.css**

Il foglio CSS viene importato attraverso:

```jsx
import "./css/style.css";
```

In questo modo gli stili vengono applicati ai componenti dell'applicazione.

**App.jsx → Componenti della dashboard**

Il componente principale organizza le varie sezioni dell'interfaccia e gestisce i dati e gli stati necessari alla visualizzazione.

**package.json → Dipendenze e comandi**

Il file definisce le librerie necessarie e i comandi utilizzati per avviare il progetto.

### Architettura attuale

Attualmente il progetto è strutturato principalmente come frontend React.

```text
┌──────────────────────────────┐
│          Browser             │
│                              │
│       React Dashboard        │
│                              │
│  Overview - Events - Systems │
└──────────────┬───────────────┘
               │
               v
       Dati simulati (Mock)
```

### Possibile evoluzione: architettura Full Stack

Per trasformare il progetto in un sistema di monitoraggio più completo, è possibile introdurre un backend Java con Spring Boot e un database PostgreSQL.

```text
┌──────────────────────────────┐
│         FRONTEND             │
│          React.js            │
│                              │
│ Dashboard e visualizzazione  │
└──────────────┬───────────────┘
               │
               │ API REST / HTTP
               │
               v
┌──────────────────────────────┐
│          BACKEND             │
│       Java + Spring Boot     │
│                              │
│ Logica applicativa           │
│ Gestione eventi e alert      │
│ Elaborazione dei dati        │
└──────────────┬───────────────┘
               │
               v
┌──────────────────────────────┐
│          DATABASE            │
│          PostgreSQL          │
│                              │
│ Eventi, dispositivi, alert   │
│ e storico del monitoraggio   │
└──────────────────────────────┘
```

In una possibile implementazione, strumenti come Wazuh potrebbero fornire eventi e alert di sicurezza, mentre Prometheus e Grafana potrebbero essere integrati per il monitoraggio delle metriche infrastrutturali.

Questa architettura permetterebbe di passare da una dashboard dimostrativa a un'applicazione Full Stack con raccolta, elaborazione, persistenza e visualizzazione di dati di monitoraggio reali.
