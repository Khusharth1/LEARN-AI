# LearnAI System Architecture Diagrams

## 1. High-Level System Architecture

```
                                LearnAI Quiz Application
                              ╔═══════════════════════════╗
                              ║     PRESENTATION LAYER     ║
                              ║  (React Components & UI)   ║
                              ╠═══════════════════════════╣
                              ║       USER INTERFACE       ║
┌─────────────────┐          ║  ┌─────────┐ ┌──────────┐  ║          ┌─────────────────┐
│   Web Browser   │◄────────►║  │Dashboard│ │   Quiz   │  ║◄────────►│   User Actions  │
│   (Any Device)  │          ║  │ (Stats) │ │ (Tests)  │  ║          │  (Click, Type)  │
└─────────────────┘          ║  └─────────┘ └──────────┘  ║          └─────────────────┘
                              ║  ┌─────────┐ ┌──────────┐  ║
                              ║  │AI Tutor │ │ History  │  ║
                              ║  │ (Chat)  │ │(Results) │  ║
                              ║  └─────────┘ └──────────┘  ║
                              ╠═══════════════════════════╣
                              ║      LAYOUT & ROUTING      ║
                              ║ ┌─────────┐ ┌───────────┐ ║
                              ║ │Sidebar  │ │Theme      │ ║
                              ║ │Menu     │ │Switcher   │ ║
                              ║ └─────────┘ └───────────┘ ║
                              ╚═══════════════════════════╝
                                           │
                                           ▼
                              ╔═══════════════════════════╗
                              ║    BUSINESS LOGIC LAYER    ║
                              ║   (Component State &       ║
                              ║    Application Logic)      ║
                              ╠═══════════════════════════╣
                              ║    AI INTELLIGENCE HUB     ║
┌─────────────────┐          ║ ┌─────────┐ ┌───────────┐ ║          ┌─────────────────┐
│  Google Gemini  │◄────────►║ │  Core   │ │  Local    │ ║◄────────►│  Question Bank  │
│   (Real AI)     │          ║ │ Engine  │ │Fallback   │ ║          │  (500+ Items)   │
│   [Optional]    │          ║ │         │ │Generator  │ ║          │  [Always Works] │
└─────────────────┘          ║ └─────────┘ └───────────┘ ║          └─────────────────┘
                              ║ ┌─────────┐ ┌───────────┐ ║
                              ║ │Analytics│ │Adaptive   │ ║
                              ║ │Engine   │ │Difficulty │ ║
                              ║ └─────────┘ └───────────┘ ║
                              ╚═══════════════════════════╝
                                           │
                                           ▼
                              ╔═══════════════════════════╗
                              ║      DATA LAYER           ║
                              ║   (Entity Abstractions)    ║
                              ╠═══════════════════════════╣
                              ║     PERSISTENCE LAYER      ║
┌─────────────────┐          ║ ┌─────────┐ ┌───────────┐ ║          ┌─────────────────┐
│   User Device   │◄────────►║ │  Quiz   │ │   Chat    │ ║◄────────►│   localStorage  │
│  (Browser)      │          ║ │Results  │ │ Messages  │ ║          │   (Client-Side) │
│                 │          ║ └─────────┘ └───────────┘ ║          │                 │
└─────────────────┘          ║ ┌─────────┐ ┌───────────┐ ║          └─────────────────┘
                              ║ │  User   │ │Analytics  │ ║
                              ║ │Progress │ │   Data    │ ║
                              ║ └─────────┘ └───────────┘ ║
                              ╚═══════════════════════════╝

Key Features:
• Dual AI System (Real + Local Fallback)
• Client-Side Data Persistence
• Responsive Multi-Device Support
• Modular Component Architecture
• Progressive Enhancement Design
```

## 2. Data Flow Architecture

```
                                    USER INTERACTION FLOW
                                         (React State)

    ┌─────────────────┐        ┌─────────────────┐        ┌─────────────────┐
    │   USER ACTION   │───────►│  COMPONENT      │───────►│   AI SERVICE    │
    │                 │        │     STATE       │        │   PROCESSING    │
    │ • Click Quiz    │        │                 │        │                 │
    │ • Type Message  │        │ • Update Loading│        │ • Generate Q's  │
    │ • Select Theme  │        │ • Store Input   │        │ • Analyze Text  │
    │ • Choose Subject│        │ • Manage Timer  │        │ • Provide Help  │
    └─────────────────┘        └─────────────────┘        └─────────────────┘
              │                          │                          │
              │                          ▼                          ▼
              │               ┌─────────────────┐        ┌─────────────────┐
              │               │   LOCAL STATE   │        │   AI RESPONSE   │
              │               │   MANAGEMENT    │        │   VALIDATION    │
              │               │                 │        │                 │
              │               │ • useState()    │        │ • Format Check  │
              │               │ • useEffect()   │        │ • Schema Valid  │
              │               │ • useCallback() │        │ • Error Handle  │
              │               └─────────────────┘        └─────────────────┘
              │                          │                          │
              ▼                          ▼                          ▼
    ┌─────────────────┐        ┌─────────────────┐        ┌─────────────────┐
    │ DATA PERSISTENCE│◄───────┤  BUSINESS LOGIC │◄───────┤  PROCESSED DATA │
    │                 │        │   PROCESSING    │        │                 │
    │ • Save to Local │        │                 │        │ • Valid Questions│
    │ • Update History│        │ • Score Calc    │        │ • Chat Response │
    │ • Store Progress│        │ • Progress Track│        │ • Analytics     │
    │ • Cache Results │        │ • Insights Gen  │        │ • Recommendations│
    └─────────────────┘        └─────────────────┘        └─────────────────┘
              │                          │                          │
              │                          ▼                          │
              │               ┌─────────────────┐                   │
              │               │   UI RENDERING  │                   │
              │               │    & FEEDBACK   │                   │
              │               │                 │                   │
              └──────────────►│ • Show Results  │◄──────────────────┘
                              │ • Update Stats  │
                              │ • Display Chat  │
                              │ • Progress Bars │
                              │ • Error Messages│
                              └─────────────────┘

SPECIFIC FLOW EXAMPLES:

Quiz Generation:
User Clicks "Generate Quiz" → State: isLoading=true → AI: Create Questions → 
Validate Response → Store in State → Render Quiz Interface

Chat Interaction:
User Types Message → Save User Message → Build Context → AI: Generate Response → 
Validate & Store → Render in Chat → Save to localStorage

Progress Tracking:
Complete Quiz → Calculate Score → Update UserProgress → Generate AI Insights → 
Store Results → Update Dashboard → Show Recommendations
```

## 3. Component Architecture & Relationships

```
                                    REACT COMPONENT HIERARCHY
                                           (OOP Structure)

                                    ┌─────────────────────┐
                                    │        App.jsx      │
                                    │   (Route Manager)   │
                                    │                     │
                                    │ • BrowserRouter     │
                                    │ • Route Definitions │
                                    │ • Layout Wrapper    │
                                    └──────────┬──────────┘
                                               │
                                               ▼
                    ┌─────────────────────────────────────────────────────────┐
                    │                    Layout.jsx                           │
                    │              (Application Shell)                       │
                    │                                                         │
                    │ • Sidebar Navigation    • Theme Management             │
                    │ • User Authentication   • Responsive Design            │
                    │ • Route Highlighting    • Global State                 │
                    └──────────────┬──────────────────────┬───────────────────┘
                                   │                      │
                    ┌──────────────▼─────────────┐        ▼
                    │        SIDEBAR             │   ┌─────────────────┐
                    │                            │   │  MAIN CONTENT   │
                    │ ┌────────────────────────┐ │   │     AREA        │
                    │ │   ThemeSwitcher.jsx    │ │   │                 │
                    │ │ ┌────────────────────┐ │ │   │ {children}      │
                    │ │ │ • Dark/Light Mode  │ │ │   │                 │
                    │ │ │ • localStorage     │ │ │   │ (Page Components)│
                    │ │ │ • CSS Variables    │ │ │   │                 │
                    │ │ └────────────────────┘ │ │   └─────────────────┘
                    │ └────────────────────────┘ │
                    │                            │
                    │ ┌────────────────────────┐ │
                    │ │   Navigation Menu      │ │
                    │ │ ┌────────────────────┐ │ │
                    │ │ │ • Dashboard Link   │ │ │
                    │ │ │ • Quiz Link        │ │ │
                    │ │ │ • Tutor Link       │ │ │
                    │ │ │ • History Link     │ │ │
                    │ │ └────────────────────┘ │ │
                    │ └────────────────────────┘ │
                    └────────────────────────────┘

PAGE COMPONENTS (Rendered in Main Content Area):

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Dashboard.jsx  │  │   Quiz.jsx      │  │  Tutor.jsx      │  │  History.jsx    │
│                 │  │                 │  │                 │  │                 │
│ ┌─────────────┐ │  │ ┌─────────────┐ │  │ ┌─────────────┐ │  │ ┌─────────────┐ │
│ │Statistics   │ │  │ │Subject      │ │  │ │Chat         │ │  │ │Past Quiz    │ │
│ │ • Avg Score │ │  │ │Selection    │ │  │ │Interface    │ │  │ │Results      │ │
│ │ • Progress  │ │  │ └─────────────┘ │  │ │ • Messages  │ │  │ │ • Timeline  │ │
│ │ • Subjects  │ │  │ ┌─────────────┐ │  │ │ • Context   │ │  │ │ • Analysis  │ │
│ └─────────────┘ │  │ │Config       │ │  │ │ • AI Help   │ │  │ │ • Trends    │ │
│ ┌─────────────┐ │  │ │ • Difficulty│ │  │ └─────────────┘ │  │ └─────────────┘ │
│ │AI Tasks     │ │  │ │ • Questions │ │  │ ┌─────────────┐ │  └─────────────────┘
│ │ • Priority  │ │  │ │ • Time      │ │  │ │Insights     │ │
│ │ • Personal  │ │  │ └─────────────┘ │  │ │ • Analytics │ │
│ │ • Adaptive  │ │  │ ┌─────────────┐ │  │ │ • Context   │ │
│ └─────────────┘ │  │ │Quiz Engine  │ │  │ │ • Learning  │ │
└─────────────────┘  │ │ • Questions │ │  │ └─────────────┘ │
                     │ │ • Timer     │ │  └─────────────────┘
                     │ │ • Scoring   │ │
                     │ └─────────────┘ │
                     │ ┌─────────────┐ │
                     │ │Results      │ │
                     │ │ • Score     │ │
                     │ │ • Analysis  │ │
                     │ │ • Solutions │ │
                     │ └─────────────┘ │
                     └─────────────────┘

UTILITY COMPONENTS (Shared Across Pages):

┌─────────────────────────────────────────────────────────────────────────┐
│                           UI COMPONENT LIBRARY                          │
│                            (Components/ui/)                             │
├─────────────────┬─────────────────┬─────────────────┬─────────────────┤
│   Button.jsx    │    Card.jsx     │   Badge.jsx     │  Progress.jsx   │
│                 │                 │                 │                 │
│ • Variants      │ • Header        │ • Status Colors │ • Animated      │
│ • Sizes         │ • Content       │ • Categories    │ • Accessible    │
│ • States        │ • Footer        │ • Custom Styles│ • Percentage    │
│ • Accessibility │ • Responsive    │ • Icons Support│ • Themes        │
└─────────────────┴─────────────────┴─────────────────┴─────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        SPECIALIZED COMPONENTS                           │
│                         (Components/*)                                  │
├─────────────────┬─────────────────┬─────────────────┬─────────────────┤
│ DebugPanel.jsx  │AITestPanel.jsx  │    Input.jsx    │ Textarea.jsx    │
│                 │                 │                 │                 │
│ • Data Stats    │ • AI Testing    │ • Validation    │ • Auto-resize   │
│ • Sample Data   │ • Mock Response │ • Themes        │ • Validation    │
│ • Clear Data    │ • Status Check  │ • Accessibility │ • Key Bindings  │
│ • Demo Mode     │ • Error Display │ • Focus States  │ • Placeholder   │
└─────────────────┴─────────────────┴─────────────────┴─────────────────┘

AI INTEGRATION LAYER:

┌─────────────────────────────────────────────────────────────────────────┐
│                         INTELLIGENCE SERVICES                           │
│                          (integrations/*)                               │
├─────────────────┬─────────────────┬─────────────────┬─────────────────┤
│    Core.js      │   Gemini.js     │   OpenAI.js     │ QuestionBank    │
│   (Orchestra)   │  (Real AI)      │ (Alternative)   │   (Local)       │
│                 │                 │                 │                 │
│ • Provider      │ • API Calls     │ • API Calls     │ • 500+ Questions│
│   Selection     │ • JSON Parse    │ • JSON Parse    │ • Categorized   │
│ • Fallback      │ • Validation    │ • Validation    │ • Deduplication │
│   Logic         │ • Rate Limits   │ • Rate Limits   │ • Shuffling     │
│ • Error         │ • Error Handle  │ • Error Handle  │ • Smart Select  │
│   Recovery      │ • Context Build │ • Context Build │ • Quality Check │
└─────────────────┴─────────────────┴─────────────────┴─────────────────┘

This architecture demonstrates:
• ENCAPSULATION: Each component manages its own state and behavior
• ABSTRACTION: Complex AI logic hidden behind simple interfaces
• MODULARITY: Components can be developed and tested independently
• POLYMORPHISM: Components adapt behavior based on props and context
• REUSABILITY: UI components used throughout the application
```

## 4. AI Intelligence Flow Diagram

```
                                AI DECISION & PROCESSING FLOW
                              (Intelligent Question Generation)

                    ┌─────────────────────────────────────────┐
                    │          USER REQUEST INITIATED         │
                    │                                         │
                    │  User clicks "Generate Quiz"           │
                    │  ├─ Subject: DSA (C)                   │
                    │  ├─ Difficulty: Medium                 │
                    │  ├─ Questions: 10                      │
                    │  └─ Time Limit: 15 minutes             │
                    └──────────────┬──────────────────────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────────────────┐
                    │         CONTEXT ENHANCEMENT            │
                    │                                         │
                    │ Check User History:                     │
                    │ ┌─────────────────────────────────────┐ │
                    │ │ Previous Quiz Results:              │ │
                    │ │ • DSA Score: 75% (3 quizzes ago)   │ │
                    │ │ • Weak Areas: ["Binary Trees",     │ │
                    │ │               "Graph Algorithms"]   │ │
                    │ │ • Recommended Difficulty: Hard      │ │
                    │ └─────────────────────────────────────┘ │
                    └──────────────┬──────────────────────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────────────────┐
                    │        AI PROVIDER SELECTION           │
                    │                                         │
                    │         Decision Tree:                  │
                    │                                         │
                    │   Is Gemini API Key Available?         │
                    │            ┌─── YES ─────┐              │
                    │            │             │              │
                    │            ▼             ▼              │
                    │   Try Real AI    OR   Use Local Bank   │
                    │   Generation           (Fallback)       │
                    │            │             │              │
                    │            └──── BOTH ───┘              │
                    │                  │                      │
                    │                  ▼                      │
                    │         Response Validation             │
                    └──────────────┬──────────────────────────┘
                                   │
                                   ▼

    ┌─────────────────────┐                    ┌─────────────────────┐
    │     REAL AI PATH    │                    │    LOCAL AI PATH    │
    │   (Google Gemini)   │                    │   (Question Bank)   │
    │                     │                    │                     │
    │ 1. BUILD PROMPT:    │                    │ 1. SUBJECT LOOKUP:  │
    │ ┌─────────────────┐ │                    │ ┌─────────────────┐ │
    │ │Generate EXACTLY │ │                    │ │Access QUESTION_ │ │
    │ │10 questions for │ │                    │ │BANKS["dsa_c"]   │ │
    │ │DSA(C) at Medium │ │                    │ │["medium"]       │ │
    │ │Focus on: Binary │ │                    │ └─────────────────┘ │
    │ │Trees, Graphs    │ │                    │                     │
    │ │Include: Code    │ │                    │ 2. SMART SELECTION: │
    │ │analysis, Theory │ │                    │ ┌─────────────────┐ │
    │ │Return: JSON     │ │                    │ │• Shuffle Array  │ │
    │ └─────────────────┘ │                    │ │• Check Used Set │ │
    │                     │                    │ │• Concept Dedup  │ │
    │ 2. API CALL:        │                    │ │• Priority Match │ │
    │ ┌─────────────────┐ │                    │ └─────────────────┘ │
    │ │POST to Gemini   │ │                    │                     │
    │ │with context and │ │                    │ 3. CUSTOMIZATION:   │
    │ │schema validation│ │                    │ ┌─────────────────┐ │
    │ └─────────────────┘ │                    │ │Create Variations│ │
    │                     │                    │ │if needed        │ │
    │ 3. RESPONSE PARSE:  │                    │ │Generate Missing │ │
    │ ┌─────────────────┐ │                    │ │Emergency Items  │ │
    │ │Clean Markdown   │ │                    │ └─────────────────┘ │
    │ │Validate Schema  │ │                    │                     │
    │ │Check Duplicates │ │                    │                     │
    │ │Count Questions  │ │                    │                     │
    │ └─────────────────┘ │                    │                     │
    └──────────┬──────────┘                    └──────────┬──────────┘
               │                                          │
               └─────────────┬──────────────┬─────────────┘
                             │              │
                             ▼              ▼
                    ┌─────────────────────────────────────────┐
                    │          QUALITY ASSURANCE             │
                    │                                         │
                    │ Validation Checks:                      │
                    │ ┌─────────────────────────────────────┐ │
                    │ │ ✓ Exact count (10 questions)        │ │
                    │ │ ✓ Format (4 options each)           │ │
                    │ │ ✓ Valid answer indices (0-3)        │ │
                    │ │ ✓ No duplicate questions            │ │
                    │ │ ✓ Explanations present              │ │
                    │ │ ✓ Difficulty appropriate           │ │
                    │ │ ✓ Subject relevance                 │ │
                    │ └─────────────────────────────────────┘ │
                    └──────────────┬──────────────────────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────────────────┐
                    │           FINAL PROCESSING             │
                    │                                         │
                    │ Question Enhancement:                   │
                    │ ┌─────────────────────────────────────┐ │
                    │ │ • Add source attribution            │ │
                    │ │ • Include learning objectives       │ │
                    │ │ • Set difficulty justification     │ │
                    │ │ • Add concept tags                  │ │
                    │ │ • Generate unique IDs               │ │
                    │ └─────────────────────────────────────┘ │
                    │                                         │
                    │ State Management:                       │
                    │ ┌─────────────────────────────────────┐ │
                    │ │ setQuestions(finalQuestions)        │ │
                    │ │ setUserAnswers(Array(10).fill(null))│ │
                    │ │ setStep("quiz")                     │ │
                    │ │ setTimeLeft(900) // 15 min in sec   │ │
                    │ │ setIsLoading(false)                 │ │
                    │ └─────────────────────────────────────┘ │
                    └──────────────┬──────────────────────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────────────────┐
                    │            UI RENDERING                 │
                    │                                         │
                    │  Quiz Interface Displays:               │
                    │  ┌─────────────────────────────────────┐│
                    │  │ • Question 1 of 10                  ││
                    │  │ • "What is the time complexity...?" ││
                    │  │ • [ ] O(1)                          ││
                    │  │ • [ ] O(log n)                      ││
                    │  │ • [ ] O(n)                          ││
                    │  │ • [ ] O(n²)                         ││
                    │  │                                     ││
                    │  │ Timer: 14:58 remaining              ││
                    │  │ Progress: [██░░░░░░░░] 10%          ││
                    │  │                                     ││
                    │  │ [Previous] [Next Question]          ││
                    │  └─────────────────────────────────────┘│
                    └─────────────────────────────────────────┘

ERROR HANDLING & FALLBACK FLOW:

Real AI Fails ──────► Retry Once ──────► Still Fails ──────► Local Fallback
     │                    │                    │                     │
     ▼                    ▼                    ▼                     ▼
Log Error           Log Retry            Log Fallback         Generate
Set Timeout         Wait 1 Second        Switch Mode          Questions
Continue            Try Again            Update UI            From Bank

Local Bank Empty ───► Emergency Mode ───► Basic Questions ────► User Warned
     │                    │                    │                     │
     ▼                    ▼                    ▼                     ▼
Check Other         Use Hardcoded        Create Simple        Show Message:
Difficulties       Question Set         True/False Items     "Limited content"

This flow demonstrates:
• INTELLIGENT DECISION MAKING: Context-aware provider selection
• ROBUST ERROR HANDLING: Multiple fallback layers ensure reliability
• QUALITY ASSURANCE: Comprehensive validation at each step
• USER EXPERIENCE: Seamless operation regardless of AI availability
• PERSONALIZATION: Adaptive content based on user history
```

## 5. Data Persistence & Entity Model

```
                            DATA PERSISTENCE ARCHITECTURE
                               (localStorage + Entities)

                        Browser localStorage Structure:
    ┌─────────────────────────────────────────────────────────────────────┐
    │                        CLIENT-SIDE STORAGE                          │
    │                         (Browser Memory)                            │
    └─────────────────────────────────────────────────────────────────────┘
                                       │
           ┌───────────────────────────┼───────────────────────────┐
           │                           │                           │
           ▼                           ▼                           ▼
    ┌─────────────┐            ┌─────────────┐            ┌─────────────┐
    │    USER     │            │    QUIZ     │            │    CHAT     │
    │    DATA     │            │   RESULTS   │            │  MESSAGES   │
    │             │            │             │            │             │
    │ Key:        │            │ Key:        │            │ Key:        │
    │ 'demo_user' │            │ 'mock_quiz  │            │ 'mock_chat  │
    │             │            │  result'    │            │  message'   │
    │ Structure:  │            │             │            │             │
    │ {           │            │ Structure:  │            │ Structure:  │
    │  full_name, │            │ [           │            │ [           │
    │  email,     │            │  {          │            │  {          │
    │  role,      │            │   id,       │            │   id,       │
    │  created_at │            │   subject,  │            │   message,  │
    │ }           │            │   score,    │            │   role,     │
    └─────────────┘            │   questions,│            │   timestamp,│
                               │   date,     │            │   subject   │
    ┌─────────────┐            │   weak_     │            │  }          │
    │   THEME     │            │   topics    │            │ ]           │
    │ SETTINGS    │            │  }          │            └─────────────┘
    │             │            │ ]           │
    │ Key:        │            └─────────────┘
    │ 'theme'     │                   │
    │             │                   ▼
    │ Value:      │            ┌─────────────┐
    │ 'dark' |    │            │    USER     │
    │ 'light'     │            │  PROGRESS   │
    └─────────────┘            │             │
                               │ Key:        │
                               │ 'mock_user  │
                               │  progress'  │
                               │             │
                               │ Structure:  │
                               │ [           │
                               │  {          │
                               │   subject,  │
                               │   mastery,  │
                               │   quizzes,  │
                               │   avg_score,│
                               │   weak_areas│
                               │  }          │
                               │ ]           │
                               └─────────────┘

                            ENTITY ABSTRACTION LAYER
                         (Object-Oriented Data Access)

    ┌─────────────────────────────────────────────────────────────────────┐
    │                         ENTITY CLASSES                              │
    │                    (Encapsulate Data Operations)                    │
    └─────────────────────────────────────────────────────────────────────┘
                                       │
           ┌───────────────────────────┼───────────────────────────┐
           │                           │                           │
           ▼                           ▼                           ▼
    ┌─────────────┐            ┌─────────────┐            ┌─────────────┐
    │    User     │            │ QuizResult  │            │ChatMessage  │
    │   Entity    │            │   Entity    │            │   Entity    │
    │             │            │             │            │             │
    │ Methods:    │            │ Methods:    │            │ Methods:    │
    │ • me()      │            │ • create()  │            │ • create()  │
    │ • login()   │            │ • filter()  │            │ • filter()  │
    │ • logout()  │            │ • update()  │            │ • update()  │
    │ • enable    │            │ • delete()  │            │ • delete()  │
    │   DemoMode()│            │ • findById()│            │ • findById()│
    │ • disable   │            │             │            │             │
    │   DemoMode()│            │ Features:   │            │ Features:   │
    │             │            │ • Auto ID   │            │ • Auto ID   │
    │ Features:   │            │ • Timestamp │            │ • Timestamp │
    │ • Session   │            │ • User Link │            │ • Context   │
    │   Management│            │ • Validation│            │ • Threading │
    │ • Demo Mode │            │ • Analytics │            │ • Search    │
    │ • Local     │            │             │            │             │
    │   Storage   │            │             │            │             │
    └─────────────┘            └─────────────┘            └─────────────┘
           │                           │                           │
           └───────────────┬───────────┼───────────────┬───────────┘
                           │           │               │
                           ▼           ▼               ▼
                    ┌─────────────────────────────────────────┐
                    │         UserProgress Entity             │
                    │                                         │
                    │ Methods:                                │
                    │ • create(data)                         │
                    │ • filter(criteria)                     │
                    │ • update(id, changes)                  │
                    │ • calculateMastery(results)            │
                    │ • identifyWeakAreas(incorrect)         │
                    │ • recommendDifficulty(performance)     │
                    │ • generateInsights(history)            │
                    │                                         │
                    │ Features:                               │
                    │ • Subject-specific tracking             │
                    │ • Mastery level calculation            │
                    │ • Adaptive recommendations             │
                    │ • Historical trend analysis            │
                    │ • AI-powered insights                  │
                    └─────────────────────────────────────────┘

                               DATA FLOW PATTERNS
                            (CRUD Operations & State)

    CREATE FLOW:
    Component ──► Entity.create() ──► Validate Data ──► Generate ID ──►
    Add Timestamp ──► Store in localStorage ──► Update Component State

    READ FLOW:
    Component ──► Entity.filter() ──► Parse localStorage ──► Apply Filters ──►
    Sort Results ──► Apply Limits ──► Return Data Array

    UPDATE FLOW:
    Component ──► Entity.update() ──► Find by ID ──► Merge Changes ──►
    Validate Result ──► Save to localStorage ──► Return Updated Object

    DELETE FLOW:
    Component ──► Entity.delete() ──► Find by ID ──► Remove from Array ──►
    Update localStorage ──► Confirm Deletion

                               EXAMPLE OPERATIONS

    // Create Quiz Result
    const result = await QuizResult.create({
      subject: 'dsa_c',
      difficulty: 'medium',
      score: 85,
      total_questions: 10,
      correct_answers: 8,
      time_taken: 420,
      questions_data: [...questionsWithAnswers],
      weak_topics: ['Binary Trees', 'Graphs'],
      ai_feedback: 'Good performance, focus on graph algorithms...'
    });
    // Generated: { id: '1634567890123', created_date: '2023-...', created_by: 'user@email.com', ...data }

    // Query User's Quiz History
    const userQuizzes = await QuizResult.filter(
      { created_by: 'user@email.com' },    // Filter criteria
      '-created_date',                      // Sort by newest first
      20                                    // Limit to 20 results
    );
    // Returns: Array of quiz results, sorted and limited

    // Update User Progress
    await UserProgress.update(progressId, {
      mastery_level: 78,                    // New calculated mastery
      quizzes_taken: 5,                     // Increment count
      average_score: 76.2,                  // Updated average
      weak_topics: ['Graph Algorithms'],    // Current weak areas
      recommended_difficulty: 'hard'        // AI recommendation
    });

    // Chat Context Building
    const recentChat = await ChatMessage.filter(
      { created_by: 'user@email.com' },
      '-timestamp',
      10
    );
    // Used to build conversation context for AI responses

                            ADVANTAGES OF THIS ARCHITECTURE

    ✓ ENCAPSULATION:     Data operations hidden behind clean entity interfaces
    ✓ CONSISTENCY:       All data access follows same patterns
    ✓ FLEXIBILITY:       Easy to migrate from localStorage to real database
    ✓ TYPE SAFETY:       Validation and structure enforcement
    ✓ PERFORMANCE:       Client-side storage = instant access
    ✓ OFFLINE CAPABLE:   No network dependency for data operations
    ✓ DEVELOPMENT:       Easy to add sample data and debug
    ✓ TESTING:           Clear data boundaries make testing straightforward

This architecture demonstrates sophisticated data management while maintaining
simplicity and reliability suitable for both development and production use.
```

---

*These diagrams provide a comprehensive visual overview of the LearnAI system architecture, showing how Object-Oriented Programming, Data Structures & Algorithms, and Software Engineering principles are integrated throughout the application design.*
