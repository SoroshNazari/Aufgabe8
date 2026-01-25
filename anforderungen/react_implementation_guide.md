# React Implementation Guide for CoMaSys

Dieses Dokument zeigt dir, wie du die Wireframes 1:1 in eine moderne React-Struktur übersetzt.

## 1. Empfohlene Ordnerstruktur
```text
src/
  api/              # Axios/Fetch Calls zum Java Backend
  components/       # Wiederverwendbare UI-Elemente
    common/         # Buttons, Inputs, Badges, Modals
    layout/         # Navbar, Sidebar, Footer
    conference/     # ConferenceCards, ConferenceForm
    talks/          # TalkList, RatingStars, SlideViewer
  context/          # AuthUserContext, ThemeContext
  hooks/            # useAuth, useConferences, useTalks
  pages/            # Die 17 Hauptseiten aus den Prompts
  types/            # TypeScript Interfaces (passend zum Backend)
  styles/           # CSS Modules oder Global Styles
```

## 2. Mapping: Wireframe -> React Component
Jeder Abschnitt in den Prompts entspricht einer Komponente:

| Wireframe Element | React Komponente | Props / Daten |
| :--- | :--- | :--- |
| **Conference Card** | `<ConferenceCard />` | `{ name, date, logo, talkCount }` |
| **Stat Card** | `<StatCard />` | `{ label, value, icon, trend }` |
| **Talk Detail Header** | `<TalkHeader />` | `{ title, speaker, status }` |
| **Rating Stars** | `<StarRating />` | `{ rating, onRate }` |
| **Feedback Modal** | `<FeedbackModal />` | `{ isOpen, onClose, onSubmit }` |

## 3. Tech-Stack Empfehlung
Da du ein professionelles Frontend brauchst, empfehle ich:
- **Framework**: Vite + React + TypeScript
- **Styling**: Vanilla CSS (wie im Guide beschrieben) oder Tailwind CSS für schnelles Design.
- **Routing**: `react-router-dom` für die Navigation zwischen den 17 Seiten.
- **State**: `React Query` (TanStack Query) – ideal, um die Daten vom Java-Backend zu laden und zu cachen.

## 4. Nächste Schritte
1. **Wireframes generieren**: Nutze die Prompts in Google Stitch.
2. **Scaffolding**: Ich kann dir helfen, die Grundstruktur (Ordner und Routing) zu erstellen.
3. **Komponenten bauen**: Wir fangen mit der Login-Seite und dem Dashboard an.
