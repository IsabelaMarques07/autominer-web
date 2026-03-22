# AutoMiner

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=flat-square&logo=tailwindcss)

**Web application for automated Sentence Mining with Anki export**

[Demo](#) · [Documentation](#architecture) · [Installation](#installation)

</div>

---

## 📖 About the Project

Link here: [Autominer on Vercel](https://autominer.vercel.app/)
**AutoMiner** is a **Sentence Mining** tool designed to accelerate language learning. It automates the process of:

1. 📝 **Entering sentences** with example contexts
2. 🎯 **Selecting words** to study from those sentences
3. 🔍 **Fetching definitions** automatically from Cambridge Dictionary
4. 📤 **Exporting cards** ready for Anki import

### Why Sentence Mining?

Sentence Mining is a proven technique for learning languages through real context. Instead of memorizing isolated words, you learn from authentic sentences, improving:
- Context comprehension
- Natural vocabulary usage
- Long-term retention

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🚀 **Batch Processing** | Enter multiple sentences at once, separated by `;` |
| 🖱️ **Intuitive Selection** | Click any word in a sentence to select it |
| 📚 **Real Definitions** | Integration with Cambridge Dictionary for authentic definitions |
| ✅ **Definition Selection** | Choose the best definition for each word |
| 📤 **Anki Export** | Generate cards ready for direct Anki import |
| 📱 **Responsive Design** | Modern interface adaptable to different screens |
| ⚡ **Visual Feedback** | Loading states and smooth animations |

---

## 🎯 Usage Flow

```
┌─────────────────────────────────────────────────────────────┐
│  1. ENTER SENTENCES                                          │
│     Type sentences separated by semicolons (;)               │
│     Ex: "The software engineer wrote clean code;"           │
│                                                            │
│  2. PROCESS                                                  │
│     Click "Process Sentences" to visualize                 │
│                                                            │
│  3. SELECT WORDS                                             │
│     Click on words you want to study                       │
│     Selected words are highlighted in blue                 │
│                                                            │
│  4. SEND TO API                                              │
│     Floating panel shows selected words                  │
│     Click "Send to API" to fetch definitions             │
│                                                            │
│  5. SELECT DEFINITIONS                                      │
│     For each word, choose the best definition            │
│     from Cambridge Dictionary                              │
│                                                            │
│  6. EXPORT TO ANKI                                          │
│     Click "Export to Anki" to generate the cards         │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Technologies

### Frontend
- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library with modern hooks
- **[TypeScript](https://www.typescriptlang.org/)** - Static typing for safety
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first styling

### Architecture
- **Modular Components** - UI divided into reusable components
- **Custom Hooks** - State logic centralized in `useSentenceMining`
- **Service Layer** - API communication abstracted in `SentenceService`
- **Type Safety** - Shared types between frontend and backend

### Backend (Required)
- Java/Spring Boot API (in this repository: [autominer](https://github.com/IsabelaMarques07/autominer))
- Endpoints: `POST /sentence` and `POST /generate`
- Cambridge Dictionary Web scraping

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- Java backend running at `localhost:8080`

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/autominer-web.git
cd autominer-web

# 2. Install dependencies
npm install

# 3. Configure the backend
# Make sure the Java API is running at http://localhost:8080

# 4. Start the development server
npm run dev

# 5. Access the application
# Open http://localhost:3000 in your browser
```

---

## 🏗️ Architecture

The project follows a layered architecture for maximum maintainability:

```
app/
├── page.tsx                    # Page composition
├── types/
│   └── index.ts               # Central types
├── services/
│   └── sentenceService.ts     # API communication
├── hooks/
│   └── useSentenceMining.ts   # State logic
└── components/                # Reusable UI
    ├── Header.tsx
    ├── TextInputSection.tsx
    ├── SentenceList.tsx
    ├── WordButton.tsx
    ├── ResultsView.tsx
    ├── DefinitionSelector.tsx
    ├── ExportPanel.tsx
    ├── SelectedWordsPanel.tsx
    └── LoadingOverlay.tsx
```

### Architecture Benefits

- ✅ **Separation of Concerns** - Each layer has a clear responsibility
- ✅ **Testability** - Isolated components and functions are easy to test
- ✅ **Reusability** - Components can be used in other contexts
- ✅ **Maintainability** - Changes are localized and predictable
- ✅ **Scalability** - Easy to add new features

For complete details, see [`ARCHITECTURE.md`](./ARCHITECTURE.md).

---

## 🔌 API Endpoints

The application expects a backend with the following endpoints:

### `POST /sentence`
Fetches definitions from Cambridge Dictionary.

**Request:**
```json
[
  {
    "fullSentence": "The software engineer wrote clean code",
    "wordToMine": "software"
  }
]
```

**Response:**
```json
[
  {
    "fullSentence": "The software engineer wrote clean code",
    "wordToMine": "software",
    "definition": [
      "the instructions that control what a computer does",
      "programs that you use to do particular jobs on a computer"
    ]
  }
]
```

### `POST /generate`
Generates cards for Anki export.

**Request:**
```json
[
  {
    "fullSentence": "The software engineer wrote clean code",
    "wordToMine": "software",
    "selectedDef": "the instructions that control what a computer does"
  }
]
```

**Response:** `200 OK` (success)

---

## 🚧 Roadmap

- [ ] Support for multiple languages (Spanish, French)
- [ ] Dark mode
- [ ] Export sentences to Anki

---

## 👨‍💻 Author

**Isabela Marques** - [Let's connect](https://www.linkedin.com/in/isabelamarques07/) - dev.isabelamarques@gmail.com

---

<div align="center">

**[⬆ Back to top](#autominer)**

Made with ❤️ and ☕ for efficient language learning

</div>
