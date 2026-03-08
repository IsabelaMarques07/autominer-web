# AutoMiner Architecture

> Complete technical documentation of the refactored AutoMiner architecture

## Overview

AutoMiner is a **Sentence Mining** application for language learning. The system allows users to input sentences, select specific words to extract definitions from Cambridge Dictionary, and export ready-to-use cards to Anki.

---

## Why Was It Refactored?

### Problems with the Original Code (326 lines in a single file):

1. **Low Cohesion** - State logic, API calls, UI, and types all mixed together
2. **Hard to Test** - Impossible to test units in isolation
3. **Low Reusability** - Components tightly coupled to specific context
4. **Maintainability Issues** - Changes in one part affected unrelated parts
5. **Readability** - Difficult to understand the complete flow at once

### Solution Applied:

**Layered Architecture** separating responsibilities into independent modules.

---

## Folder Structure

```
app/
├── page.tsx                    # Main page - component composition
├── types/
│   └── index.ts               # Application central types
├── services/
│   └── sentenceService.ts     # Backend API communication
├── hooks/
│   └── useSentenceMining.ts   # State and business logic
└── components/                # Reusable UI components
    ├── index.ts               # Centralized exports
    ├── Header.tsx             # Application header
    ├── TextInputSection.tsx   # Text input area
    ├── SentenceList.tsx       # List of processed sentences
    ├── WordButton.tsx         # Individual word button
    ├── ResultsView.tsx        # Results display
    ├── DefinitionSelector.tsx # Definition selection
    ├── ExportPanel.tsx        # Export button
    ├── SelectedWordsPanel.tsx  # Floating words panel
    └── LoadingOverlay.tsx     # Loading overlay
```

---

## Architecture Layers

### 1. Types Layer (`/types`)

**Responsibility:** Define data contracts between all layers.

**Why Separated?**
- Types are shared across frontend, backend, and components
- Centralizes changes to data structure
- Ensures type safety throughout the application

**Main Types:**
- `MinedSentence` - API response with definitions
- `SelectedWord` - User-selected word
- `ExportData` - Data ready for Anki export
- Indexed state maps (`SelectedWordsMap`, `SelectedDefinitionsMap`)

### 2. Service Layer (`/services`)

**Responsibility:** Encapsulate HTTP communication with the backend.

**Why Separated?**
- Isolates protocol details (fetch, headers, JSON)
- Facilitates mocking for tests
- Allows swapping implementations (e.g., axios) without affecting the rest
- Centralizes network error handling

**`SentenceService` Class:**
```typescript
- mineSentences(payload) → Promise<MinedSentence[]>
- exportToAnki(data) → Promise<void>
```

### 3. Logic Layer (`/hooks`)

**Responsibility:** Manage state and business rules.

**Why in a Custom Hook?**
- Automatically reacts to state changes
- Allows reuse in other components if needed
- Clear separation between state and UI

**`useSentenceMining` Hook Manages:**
- Input states (text, sentences, selected words)
- Result states (loading, results, definitions)
- Computed states (hasResults, hasSentences, selectedWordsCount)
- Input handlers (processText, selectWord)
- API handlers (sendToBackend, exportToAnki)
- Result handlers (selectDefinition)
- Reset handlers (reset, goBack)

### 4. Presentation Layer (`/components`)

**Responsibility:** Render UI without business logic.

**Why Multiple Small Components?**
- Each component has a single responsibility
- Facilitates isolated testing
- Allows flexible composition
- Reusable in other pages

**Components and Their Functions:**

| Component | Responsibility | Main Props |
|-----------|----------------|------------|
| `Header` | Title and description | title, description |
| `TextInputSection` | Text input + process button | value, onChange, onProcess |
| `SentenceList` | List of sentences with words | sentences, selectedWords, onWordClick |
| `WordButton` | Individual word button | word, isSelected, onClick |
| `ResultsView` | Results container | results, selectedDefinitions, onDefinitionSelect |
| `DefinitionSelector` | Clickable definitions list | definitions, selectedIndex, onSelect |
| `ExportPanel` | Export button | onExport, disabled |
| `SelectedWordsPanel` | Floating bottom panel | selectedWords, isLoading, onSend |
| `LoadingOverlay` | Loading overlay | isLoading, message |

### 5. Composition Layer (`page.tsx`)

**Responsibility:** Orchestrate components and define the flow.

**What the Page Does:**
1. Instantiates the `useSentenceMining` hook
2. Destructures states and actions
3. Conditionally renders components based on states
4. Connects event handlers to components

**Conditional Rendering Flow:**
```
┌─────────────────────────────────────────────────────────┐
│  Header (always visible)                                 │
├─────────────────────────────────────────────────────────┤
│  IF !hasResults:                                         │
│    → TextInputSection                                    │
│                                                          │
│  IF hasSentences && !hasResults:                         │
│    → SentenceList                                        │
│                                                          │
│  IF hasResults:                                          │
│    → ResultsView + ExportPanel                           │
│                                                          │
│  IF selectedWordsCount > 0 && !hasResults:               │
│    → SelectedWordsPanel (floating)                       │
│                                                          │
│  IF isLoading:                                           │
│    → LoadingOverlay                                      │
└─────────────────────────────────────────────────────────┘
```

---

## Data Flow

### 1. Input → Processing Flow

```
User types text
    ↓
TextInputSection (onChange)
    ↓
useSentenceMining.setInputText
    ↓
User clicks "Process"
    ↓
useSentenceMining.processText()
    ↓
Split by ';' → Trim → Filter empty
    ↓
setSentences([{text, words}])
    ↓
SentenceList renders with WordButtons
```

### 2. Word Selection Flow

```
User clicks a word
    ↓
WordButton (onClick)
    ↓
SentenceList (onWordClick)
    ↓
useSentenceMining.selectWord(word, sentenceIdx, wordIdx)
    ↓
Cleans word punctuation
    ↓
setSelectedWords({ [sentenceIdx]: {word, wordIndex} })
    ↓
WordButton re-renders with isSelected=true
    ↓
SelectedWordsPanel appears (floating)
```

### 3. API Sending Flow

```
User clicks "Send to API"
    ↓
SelectedWordsPanel (onSend)
    ↓
useSentenceMining.sendToBackend()
    ↓
Builds payload: {fullSentence, wordToMine}[]
    ↓
sentenceService.mineSentences(payload)
    ↓
POST http://localhost:8080/sentence
    ↓
Backend queries Cambridge Dictionary
    ↓
Returns MinedSentence[]
    ↓
setResults(data)
    ↓
Clears sentences/input (focus on results)
    ↓
ResultsView renders
```

### 4. Definition Selection Flow

```
User clicks a definition
    ↓
DefinitionSelector (onSelect)
    ↓
ResultsView (onDefinitionSelect)
    ↓
useSentenceMining.selectDefinition(resultIdx, defIdx)
    ↓
setSelectedDefinitions({ [resultIdx]: defIdx })
    ↓
Definition re-renders highlighted
```

### 5. Anki Export Flow

```
User clicks "Export to Anki"
    ↓
ExportPanel (onExport)
    ↓
useSentenceMining.exportToAnki()
    ↓
prepareExportData(): combines results + selected definitions
    ↓
sentenceService.exportToAnki(exportData)
    ↓
POST http://localhost:8080/generate
    ↓
Backend generates Anki cards
    ↓
Success alert
```

---

## Design Decisions

### Why Use a Custom Hook Instead of Direct useState?

| Approach | Problem |
|----------|---------|
| useState in page | Logic scattered, hard to test, UI/state coupling |
| useSentenceMining | Centralized state, reusable, testable in isolation |

### Why Such Small Components?

**Single Responsibility Principle:** Each component does one thing well.

- `WordButton` doesn't know about sentences, only about being clickable
- `DefinitionSelector` doesn't know about backend, only about showing options
- `ExportPanel` doesn't know what is being exported, only triggers the action

This allows:
- Testing `WordButton` in isolation with Storybook
- Reusing `DefinitionSelector` in another context
- Replacing `ExportPanel` with a version with different icon

### Why Separate Types?

If the backend changes the response structure, we only update:
1. `types/index.ts` - update interface
2. `services/sentenceService.ts` - adjust parsing if needed

Components and hooks keep working as long as the interface is maintained.

### Why the Computed States Pattern?

```typescript
const hasResults = results.length > 0;
const hasSentences = sentences.length > 0;
```

Instead of checking `results.length > 0` in multiple places, we centralize in a variable with clear semantics. This:
- Avoids magic numbers scattered around
- Facilitates logic changes (e.g., maybe needs to be > 1 in the future)
- Improves readability: `{hasResults && (...)}`

---

## Refactoring Benefits

### Before (Monolithic Code)

- 326 lines in one file
- 9 useState states
- 8 handler functions
- JSX mixed with logic
- Comments explaining what each part does

### After (Modular Architecture)

| Aspect | Before | After |
|--------|--------|-------|
| Lines per file | 326 | Maximum 120 in hook |
| Responsibilities | 1 file does everything | 5 separate layers |
| Testability | Hard | Easy (mock each layer) |
| Reusability | None | Reusable components |
| Maintenance | Risky | Safe (isolated changes) |
| Understanding | High effort | Clear and documented flow |

---

## Testability

With the separated architecture, each layer can be tested in isolation:

### Testing the Service

```typescript
// Mock fetch
const mockFetch = jest.fn();
global.fetch = mockFetch;

const service = new SentenceService();
await service.mineSentences([{fullSentence: "Test", wordToMine: "test"}]);

expect(mockFetch).toHaveBeenCalledWith(
  "http://localhost:8080/sentence",
  expect.objectContaining({ method: "POST" })
);
```

### Testing the Hook

```typescript
// Render hook with service mock
const { result } = renderHook(() => useSentenceMining());

act(() => result.current.setInputText("Hello; World"));
act(() => result.current.processText());

expect(result.current.sentences).toHaveLength(2);
```

### Testing the Component

```typescript
// Render component with controlled props
render(<WordButton word="test" isSelected={true} onClick={mockFn} />);

expect(screen.getByText("test")).toHaveClass("bg-blue-600");
```

---

## Extensibility

The architecture facilitates adding new features:

### Add New Dictionary Language

1. Add `dictionary: 'cambridge' | 'oxford'` to `MiningPayload`
2. Update `sentenceService.mineSentences` to accept parameter
3. Add dropdown in `TextInputSection` to choose dictionary

### Add Anki Card Preview

1. Create `AnkiCardPreview` component
2. Receive `ExportData` as prop
3. Render card template
4. Add to `ResultsView` before `ExportPanel`

### Add Mining History

1. Create `useMiningHistory` hook
2. Save to localStorage on each `setResults`
3. Create `MiningHistoryList` component
4. Render below `Header`

---

## Conclusion

The refactoring applied SOLID principles:

- **S**ingle Responsibility - Each file has one responsibility
- **O**pen/Closed - Components open for extension, closed for modification
- **L**iskov Substitution - Components can be replaced by variations
- **I**nterface Segregation - Specific props for each component
- **D**ependency Inversion - Hook depends on abstraction (service), not implementation

The result is an application easier to understand, test, maintain, and evolve.
