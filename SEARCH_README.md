# Global Search System - Complete Implementation Guide

## Table of Contents
1. [Overview](#overview)
2. [Architecture & Design Decisions](#architecture)
3. [Components](#components)
4. [Search Logic](#search-logic)
5. [Database Queries](#database-queries)
6. [Keyboard Shortcuts](#keyboard-shortcuts)
7. [Recent Searches](#recent-searches)
8. [UI/UX Best Practices](#uiux-best-practices)
9. [How to Extend](#how-to-extend)
10. [Troubleshooting](#troubleshooting)

---

## Overview

The Global Search System is a **Command Palette-style search** accessible from anywhere in the app via the navbar or keyboard shortcut (⌘K / Ctrl+K).

### Features

- 🔍 **Real-time search** as you type (200ms debounce)
- 🎯 **Multi-entity search**: Components + Users
- 🏷️ **Visual categorization**: Separate groups for components and users
- 🕐 **Recent searches**: Persistent local storage
- ⌨️ **Keyboard navigation**: Full arrow key + enter support
- 🎨 **Modern UI**: shadcn/ui Command component with proper styling

---

## Architecture & Design Decisions

### Tech Stack

- **UI**: shadcn/ui `Command` component (built on Radix UI)
- **State**: React `useState` + `useCallback` + `useEffect`
- **Storage**: `localStorage` for recent searches
- **Database**: Supabase with ILIKE pattern matching
- **Icons**: Lucide React (shadcn standard)

### Component Structure

```
NavBar.tsx (Parent)
  └── SearchCommand.tsx (Search Logic)
        ├── CommandDialog (shadcn)
        ├── CommandInput (shadcn)
        └── CommandList (shadcn)
              ├── CommandGroup: Recent Searches
              ├── CommandGroup: Components
              └── CommandGroup: Users
```

### Key Design Decisions

#### 1. Debounced Search (200ms)

```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    performSearch(query)
  }, 200)
  return () => clearTimeout(timer)
}, [query, performSearch])
```

**Why?**
- ✅ Reduces database calls
- ✅ Better UX (no flickering)
- ✅ Saves bandwidth

#### 2. LocalStorage for Recent Searches

```typescript
// Save
localStorage.setItem("recent-searches", JSON.stringify(searches))

// Load
const stored = localStorage.getItem("recent-searches")
```

**Why?**
- ✅ Instant access (no network call)
- ✅ Persistent across sessions
- ✅ Private to user

#### 3. Separate Queries for Components and Users

```typescript
// Query 1: Components (public only)
const { data: componentsData } = await supabase
  .from("components")
  .select("id, name, description, category")
  .eq("is_public", true)
  .or(`name.ilike.${pattern},description.ilike.${pattern}`)

// Query 2: Users
const { data: profilesData } = await supabase
  .from("profiles")
  .select("id, display_name, avatar_url")
  .ilike("display_name", pattern)
```

**Why?**
- ✅ Components and users have different fields
- ✅ Different limits per type
- ✅ Can customize search scope independently

---

## Components

### SearchCommand.tsx

**Location**: `components/SearchCommand.tsx`

**Props**:
```typescript
interface SearchCommandProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}
```

**Usage**:
```tsx
<SearchCommand open={open} onOpenChange={setOpen} />
```

**Internal State**:
```typescript
const [query, setQuery] = useState("")
const [results, setResults] = useState<SearchResult[]>([])
const [loading, setLoading] = useState(false)
const [recentSearches, setRecentSearches] = useState<string[]>([])
```

**Key Functions**:

1. **performSearch()**: Main search logic
2. **handleSelect()**: Navigate to result
3. **saveRecentSearch()**: Persist search term
4. **handleRecentSearch()**: Re-run recent search

---

## Search Logic

### Search Flow

```
User types → Debounce 200ms → Supabase query → Update results
```

### Search Pattern (ILIKE)

```typescript
const searchPattern = `%${searchTerm}%`

// Matches: "button", "my-button", "button-component"
```

### Result Structure

```typescript
interface SearchResult {
  id: string
  type: "component" | "user"
  name: string
  description?: string  // For components
  category?: string     // For components
  avatar_url?: string   // For users
}
```

### Empty State

When no results found:
```tsx
<CommandEmpty>
  <Search className="size-8 text-muted-foreground/50" />
  <p>No results found for "{query}"</p>
  <p>Try searching for components or users</p>
</CommandEmpty>
```

---

## Database Queries

### Components Search

```sql
SELECT id, name, description, category
FROM components
WHERE is_public = true
  AND (name ILIKE '%term%' OR description ILIKE '%term%')
LIMIT 5;
```

**Security**: Only public components (`is_public = true`)

### Users Search

```sql
SELECT id, display_name, avatar_url
FROM profiles
WHERE display_name ILIKE '%term%'
LIMIT 5;
```

**Note**: Consider adding privacy controls if needed

---

## Keyboard Shortcuts

### Global Shortcut: ⌘K / Ctrl+K

```typescript
useEffect(() => {
  const down = (e: KeyboardEvent) => {
    if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      setOpen((open) => !open)
    }
  }
  document.addEventListener("keydown", down)
  return () => document.removeEventListener("keydown", down)
}, [])
```

**Location**: In `NavBar.tsx`, controls the `open` state passed to `SearchCommand`

### Navigation Shortcuts

| Key | Action |
|-----|--------|
| ⌘K | Toggle search dialog |
| ↑ / ↓ | Navigate results |
| Enter | Select result |
| Escape | Close dialog |

---

## Recent Searches

### Data Structure

```typescript
const [recentSearches, setRecentSearches] = useState<string[]>([])
// Example: ["button", "card", "input"]
```

### Storage Format (localStorage)

```json
["button", "card component", "user profile"]
```

### Max Items: 5

```typescript
searches = [term, ...searches.filter((s) => s !== term)].slice(0, 5)
```

### Display Logic

```tsx
{query.trim() === "" && recentSearches.length > 0 && (
  <CommandGroup heading="Recent Searches">
    {recentSearches.map((term) => (
      <CommandItem onSelect={() => handleRecentSearch(term)}>
        <Search className="size-4" />
        <span>{term}</span>
      </CommandItem>
    ))}
  </CommandGroup>
)}
```

---

## UI/UX Best Practices

### shadcn/ui v4 Patterns

#### 1. Icon Pattern - `data-icon`

```tsx
// ✅ Correct - No sizing classes
<Search className="size-4 text-muted-foreground" />

// ❌ Wrong
<Search className="h-4 w-4" />
```

#### 2. Loading State

```tsx
{loading && (
  <div className="flex items-center justify-center py-6">
    <Loader2 className="size-5 animate-spin text-muted-foreground" />
  </div>
)}
```

#### 3. Visual Grouping with Separators

```tsx
{componentResults.length > 0 && userResults.length > 0 && (
  <CommandSeparator />
)}
```

#### 4. Category Badges

```tsx
{result.category && (
  <span className="ml-auto text-xs bg-secondary px-2 py-0.5 rounded">
    {result.category}
  </span>
)}
```

#### 5. Avatar Support

```tsx
{result.avatar_url ? (
  <img src={result.avatar_url} className="size-4 rounded-full" />
) : (
  <User className="size-4 text-muted-foreground" />
)}
```

---

## How to Extend

### Add New Search Entity (e.g., "Collections")

1. **Update SearchResult interface**:
```typescript
type: "component" | "user" | "collection"
```

2. **Add database query**:
```typescript
const { data: collectionsData } = await supabase
  .from("collections")
  .select("id, name, description")
  .ilike("name", searchPattern)
  .limit(3)
```

3. **Add CommandGroup**:
```tsx
<CommandGroup heading="Collections">
  {collectionResults.map((result) => (
    <CommandItem onSelect={() => handleSelect(result)}>
      <Folder className="size-4" />
      <span>{result.name}</span>
    </CommandItem>
  ))}
</CommandGroup>
```

4. **Add navigation**:
```typescript
if (result.type === "collection") {
  router.push(`/collections/${result.id}`)
}
```

### Add Filters

```typescript
// Add state
const [filter, setFilter] = useState<"all" | "components" | "users">("all")

// Modify query
if (filter === "all" || filter === "components") {
  // Search components
}
if (filter === "all" || filter === "users") {
  // Search users
}
```

### Add Advanced Search

```typescript
// Full-text search with rankings
const { data } = await supabase.rpc("search_all", {
  search_term: query,
  limit: 10,
})
```

---

## Troubleshooting

### Search Not Working

1. **Check Supabase connection**:
```typescript
console.log("Supabase client:", supabase)
```

2. **Check query results**:
```typescript
console.log("Components:", componentsData)
console.log("Users:", profilesData)
```

3. **Verify RLS policies**:
```sql
-- Components must be public
SELECT * FROM components WHERE is_public = true LIMIT 1;
```

### Keyboard Shortcut Not Working

1. **Check event listener**:
```typescript
document.addEventListener("keydown", (e) => {
  console.log("Key pressed:", e.key, e.metaKey, e.ctrlKey)
})
```

2. **Check focus**: Shortcut only works when not in input

3. **Prevent default**: Ensure `e.preventDefault()` is called

### Recent Searches Not Persisting

1. **Check localStorage**:
```typescript
console.log("Recent searches:", localStorage.getItem("recent-searches"))
```

2. **Clear storage**:
```typescript
localStorage.removeItem("recent-searches")
```

### Performance Issues

1. **Increase debounce**:
```typescript
const timer = setTimeout(() => performSearch(query), 300) // was 200
```

2. **Decrease limit**:
```typescript
.limit(3) // was 5
```

3. **Add caching**:
```typescript
const cache = new Map<string, SearchResult[]>()
```

---

## File Structure

```
components/
├── NavBar.tsx                 # Parent component, ⌘K handler
├── SearchCommand.tsx          # Search logic & UI
└── ui/
    └── command.tsx            # shadcn Command component

Files referenced:
- lib/supabase/client.ts       # Supabase client
- app/browse/[id]/page.tsx     # Component detail destination
- app/user/[id]/page.tsx       # User profile destination (if exists)
```

---

## Summary

The Global Search System provides:
- ✅ Instant search across components and users
- ✅ Keyboard-first navigation (⌘K)
- ✅ Persistent recent searches
- ✅ Clean shadcn/ui v4 implementation
- ✅ Extensible architecture

**Key Takeaway**: The search is built on the shadcn/ui Command component, which provides excellent accessibility and keyboard navigation out of the box. The debounced search queries keep the UI responsive while minimizing database load.
