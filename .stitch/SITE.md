# Site Vision - VivenciasApp

## 1. Overview

VivenciasApp is a mobile application designed for capturing, organizing, and sharing life experiences (vivencias). The app allows users to document personal stories, memories, and moments with rich media support.

## 2. Target Audience

- Adults aged 25-55 who value personal storytelling
- People who want to preserve family memories
- Travelers and adventure seekers
- Users who enjoy reflective journaling

## 3. Core Features

### Phase 1 (Current)
- [x] Basic tab navigation structure
- [ ] Home feed with user experiences
- [ ] Search functionality
- [ ] User profile/settings

### Phase 2
- [ ] Create new experience flow
- [ ] Photo/video integration
- [ ] Location tagging
- [ ] Date and timeline view

### Phase 3
- [ ] Social sharing features
- [ ] Private/public experience toggle
- [ ] Export to PDF/book format
- [ ] Family sharing circles

## 4. Sitemap

```
src/app/
├── _layout.tsx              # Root layout with Stack
├── (tabs)/
│   ├── _layout.tsx          # Tab navigation layout ✅
│   ├── index.tsx            # Home feed
│   ├── search.tsx           # Search experiences
│   ├── create.tsx           # Create new experience
│   └── profile.tsx          # User profile
├── experience/
│   ├── [id].tsx             # Experience detail view
│   └── create.tsx           # Create experience flow
└── settings/
    ├── index.tsx            # Settings main
    └── account.tsx          # Account settings
```

## 5. Roadmap

### Current Sprint
- [x] Set up project structure with Expo Router
- [x] Implement basic tab navigation
- [x] Design and implement layout with Stitch
- [ ] Create home screen with experience cards

### Next Sprint
- [ ] Search functionality with filters
- [ ] Create experience flow
- [ ] User profile page

### Backlog
- [ ] Dark mode support
- [ ] Offline support
- [ ] Push notifications
- [ ] Social features

## 6. Creative Freedom

### Page Ideas
1. **Onboarding Flow** - Welcome screens for new users
2. **Experience Detail** - Full view of a single experience
3. **Timeline View** - Chronological view of all experiences
4. **Map View** - Geographic visualization of experiences
5. **Family Circles** - Shared experience groups
6. **Export Options** - PDF, book, or share experiences

### Design explorations
- Card-based layouts for experience previews
- Immersive full-screen experience views
- Smooth transitions between screens
- Haptic feedback for interactions

## 7. Technical Stack

- **Framework**: Expo SDK 54
- **Navigation**: Expo Router v6
- **Styling**: NativeWind (Tailwind CSS)
- **Database**: Drizzle ORM + SQLite
- **Icons**: Ionicons (@expo/vector-icons)
- **Animations**: React Native Reanimated
- **Gestures**: React Native Gesture Handler

## 8. Stitch Integration

- **Project ID**: 9818267847899339958
- **Device Type**: MOBILE
- **Design Theme**: Light mode, Inter font, 12px roundness, #208AEF accent
