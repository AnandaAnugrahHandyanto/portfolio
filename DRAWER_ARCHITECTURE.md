# DRAWER_ARCHITECTURE.md

## 1. Current Component Tree

```
app.vue (root)
├── Header.vue
│   └── MobileMenuButton.vue (hamburger button)
├── MobileDrawer.vue (active drawer implementation)
│   └── ThemeToggle.vue
├── MobileDrawerV2.vue (UNUSED - obsolete)
├── sections/
│   ├── Hero.vue
│   ├── About.vue
│   ├── Projects.vue
│   ├── TechStack.vue
│   ├── Experience.vue
│   ├── Certificates.vue
│   └── Contact.vue
├── Footer.vue
└── layouts/default.vue (minimal wrapper)
```

---

## 2. Current State Machine

### Parent State (`app.vue`)

| State Variable | Type | Initial | Transitions |
|----------------|------|---------|-------------|
| `drawerMounted` | `ref<boolean>` | `false` | `toggleMobileMenu()`: `!drawerMounted`<br>`closeMobileMenu()`: `false`<br>`minimizeMobileMenu()`: unchanged<br>`restoreMobileMenu()`: unchanged |
| `drawerMinimized` | `ref<boolean>` | `false` | `toggleMobileMenu()` (if minimized): `false`<br>`closeMobileMenu()`: `false`<br>`minimizeMobileMenu()`: `true`<br>`restoreMobileMenu()`: `false` |
| `hamburgerOpen` | `ref<boolean>` | `false` | `toggleMobileMenu()`: `!hamburgerOpen` (or `true` if restoring)<br>`closeMobileMenu()`: `false`<br>`minimizeMobileMenu()`: `false`<br>`restoreMobileMenu()`: `true` |

### Child State (`MobileDrawer.vue`)

| State Variable | Type | Initial | Transitions |
|----------------|------|---------|-------------|
| `isVisible` | `ref<boolean>` | `false` | `watch(props.open=true)`: `true`<br>`onAfterLeave()`: `false` |
| `isLeaving` | `ref<boolean>` | `false` | `watch(props.open=false)`: `true`<br>`handleClose()`: `true`<br>`onBeforeLeave()` (if minimized): `false`<br>`onAfterLeave()`: `false` |
| `isMinimized` | `computed` | `props.windowMinimized` | Reacts to `props.windowMinimized` |

---

## 3. Current Event Flow

### Open Flow
```
User clicks hamburger (Header → MobileMenuButton)
    ↓
@click → $emit('click')
    ↓
Header @toggle → app.vue toggleMobileMenu()
    ↓
drawerMounted = true, hamburgerOpen = true
    ↓
MobileDrawer receives :open=true
    ↓
watch(props.open) [immediate] → isVisible=true, isLeaving=false, lockBodyScroll()
    ↓
onMounted → addEventListener('keydown', handleKeydown)
    ↓
Transition: .drawer-enter-active (panel slides in)
```

### Close Flow (User Action)
```
User clicks: backdrop / red button / nav link / presses Escape
    ↓
handleClose() → isLeaving=true, emit('close')
    ↓
Parent @close → closeMobileMenu()
    ↓
drawerMounted=false, drawerMinimized=false, hamburgerOpen=false
    ↓
MobileDrawer receives :open=false
    ↓
watch(props.open=false) → isLeaving=true (redundant)
    ↓
Transition: .drawer-leave-active (panel slides out)
    ↓
onBeforeLeave(el) → el.classList.add('is-leaving')
    ↓
onAfterLeave() → isVisible=false, isLeaving=false, unlockBodyScroll(), emit('closed')
```

### Minimize Flow
```
User clicks yellow button
    ↓
toggleMinimize() → emit('minimize')
    ↓
Parent @minimize → minimizeMobileMenu()
    ↓
drawerMinimized=true, hamburgerOpen=false
    ↓
MobileDrawer receives :window-minimized=true
    ↓
isMinimized computed = true
    ↓
CSS .is-minimized → transform: translateX(100%) scale(0.96)
    ↓
watch(windowMinimized) → unlockBodyScroll()
```

### Restore Flow
```
User clicks green button (on minimized floating window)
    ↓
handleRestore() → emit('restore')
    ↓
Parent @restore → restoreMobileMenu()
    ↓
drawerMinimized=false, hamburgerOpen=true
    ↓
MobileDrawer receives :window-minimized=false
    ↓
watch(windowMinimized=false) → lockBodyScroll() (since props.open=true)
    ↓
CSS .is-minimized removed → panel slides back
```

---

## 4. Known Bugs

### Bug 1: Race Condition - `isLeaking=true` During Open
**Location:** `MobileDrawer.vue` lines 111-114, 155-157
**Cause:** `handleKeydown` listener registered in `onMounted` (runs AFTER `watch(props.open)` with `immediate: true`). If Escape keydown fires between mount and first render, `handleClose()` sets `isLeaving=true` while `props.open=true` and `isVisible=true`.
**Evidence:** Runtime log shows `newOpen=true` with `isLeaving=true` and `isVisible=false` (impossible state per transition logic).

### Bug 2: Duplicate `isLeaving` Assignment on Close
**Location:** `MobileDrawer.vue` line 165 (watcher) vs line 112 (handleClose)
**Cause:** When `handleClose()` emits `close`, parent sets `drawerMounted=false`, triggering child watcher which ALSO sets `isLeaving=true`. Double assignment, harmless but confusing.

### Bug 3: `onBeforeLeave` Resets `isLeaving` When Minimized
**Location:** `MobileDrawer.vue` lines 139-142
**Cause:** `onBeforeLeave` fires during leave transition. If `props.windowMinimized=true`, it sets `isLeaving=false`, then `onAfterLeave` sets `isLeaving=false` again. Transition may not render correctly.

### Bug 4: `v-show` on Transition Root Element
**Location:** `MobileDrawer.vue` line 3: `<div v-show="isVisible">` inside `<Transition>`
**Cause:** Vue Transition expects `v-if` for enter/leave hooks. `v-show` keeps element in DOM, may cause transition hooks to fire incorrectly or not at all.

### Bug 5: Two Drawer Implementations
**Files:** `MobileDrawer.vue` (used) vs `MobileDrawerV2.vue` (unused)
**Cause:** `MobileDrawerV2.vue` has different architecture (v-if based, separate transitions for backdrop/panel/floating) but is not imported anywhere.

---

## 5. Files Involved

| File | Role | Lines | Status |
|------|------|-------|--------|
| `app.vue` | Root component, state owner | 71 | **ACTIVE** |
| `components/MobileDrawer.vue` | Drawer implementation | 247 | **ACTIVE** |
| `components/Header.vue` | Header with hamburger button | 75 | **ACTIVE** |
| `components/MobileMenuButton.vue` | Hamburger button component | 23 | **ACTIVE** |
| `components/MobileDrawerV2.vue` | Alternative drawer (unused) | 232 | **OBSOLETE** |
| `layouts/default.vue` | Layout wrapper | 11 | **ACTIVE** |
| `composables/useNavigation.ts` | Scroll navigation (unrelated) | 126 | **ACTIVE** |

---

## 6. Variables Involved

### Parent (`app.vue`)
- `drawerMounted` — controls drawer mount/unmount, passed as `:open`
- `drawerMinimized` — controls minimized state, passed as `:window-minimized`
- `hamburgerOpen` — controls hamburger icon state, passed to `Header`

### Child (`MobileDrawer.vue`)
- `isVisible` — controls `v-show` on transition wrapper
- `isLeaving` — controls leave transition CSS classes, backdrop opacity
- `isMinimized` (computed) — mirrors `props.windowMinimized`
- `panelRef`, `backdropRef` — template refs (unused in logic)

### Props Received
- `open: boolean` — from `drawerMounted`
- `windowMinimized: boolean` — from `drawerMinimized`

### Emits to Parent
- `close` — user wants to close
- `minimize` — user clicked minimize
- `maximize` — user clicked maximize (green button, fullscreen)
- `restore` — user clicked restore (from minimized)
- `closed` — leave transition complete

---

## 7. Obsolete Files

| File | Reason |
|------|--------|
| `components/MobileDrawerV2.vue` | Not imported anywhere. Different architecture (v-if, separate transitions). No references in codebase. |

---

## 8. Active Files

| File | Purpose |
|------|---------|
| `app.vue` | State machine root, event handlers |
| `components/MobileDrawer.vue` | Drawer UI, transitions, internal state |
| `components/Header.vue` | Desktop nav + hamburger trigger |
| `components/MobileMenuButton.vue` | Hamburger button (used by Header) |
| `layouts/default.vue` | Page wrapper (minimal) |
| `components/sections/*.vue` | Page sections (unrelated to drawer) |
| `components/ThemeToggle.vue` | Theme switcher (used in drawer) |
| `components/Footer.vue` | Footer |
| `composables/useNavigation.ts` | Scroll spy (unrelated) |

---

## 9. Current Transition Flow

### Enter Transition (Open)
```
<Transition name="drawer">
  <div v-show="isVisible">          ← Vue sees this as always present
    <div v-show="!isLeaving">       ← Backdrop
    <div v-show="!isLeaving">       ← Panel
```

**CSS Classes Applied:**
- `.drawer-enter-from` → `opacity: 1` (no-op)
- `.drawer-enter-active` → `transition: all 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- Panel: `transform: translateX(0)` (from CSS line 204)
- Panel `.is-minimized`: `transform: translateX(100%) scale(0.96)`

### Leave Transition (Close)
```
<Transition name="drawer">
  <div v-show="isVisible">
    <div v-show="!isLeaving">       ← Hidden when isLeaving=true
    <div v-show="!isLeaving">       ← Hidden when isLeaving=true
```

**CSS Classes Applied:**
- `.drawer-leave-active` → `transition: all 300ms cubic-bezier(0.55, 0.055, 0.675, 0.19)`
- `.drawer-leave-to` → `opacity: 1` (no-op)
- `onBeforeLeave(el)` → `el.classList.add('is-leaving')`
- Panel `.is-leaving`: `transform: translateX(100%)`
- Backdrop `.opacity-0`: `opacity: 0`

### Transition Hooks
| Hook | Timing | Actions |
|------|--------|---------|
| `@before-leave` | Leave starts | Add `is-leaving` class to root; if minimized, set `isLeaving=false` |
| `@after-leave` | Leave ends | `isVisible=false`, `isLeaving=false`, unlock scroll, emit `closed` |

### Critical Issue: `v-show` vs `v-if`
The Transition wrapper uses `v-show="isVisible"` on its direct child. Vue Transition **requires `v-if`** for proper enter/leave lifecycle. With `v-show`:
- Element stays in DOM always
- `onBeforeLeave` / `onAfterLeave` may not fire correctly
- CSS transition classes may not apply/remove as expected
- `isVisible=false` only hides via `display: none`, doesn't trigger leave transition

---

## Summary

**Architecture:** Parent-owned state machine (`app.vue`) with child (`MobileDrawer.vue`) managing visual transitions via Vue Transition + internal refs.

**Primary Bug:** Race condition between `onMounted` keydown listener registration and `watch(props.open)` immediate callback allows `handleClose()` to set `isLeaving=true` during open state.

**Root Cause of Impossible State:** `v-show` on Transition child breaks Vue's transition lifecycle, combined with keydown listener race condition.

**Obsolete Code:** `MobileDrawerV2.vue` exists but is dead code.