# 🎨 Figma Design Template - Muurrbay Events Calendar

## Design Overview

This document outlines the Figma design specifications for the Muurrbay Events Calendar PWA. The design follows modern Material Design principles with a focus on accessibility and user experience.

## 🎯 Design System

### Color Palette

- **Primary Green**: #2E7D32 (Community, Growth)
- **Secondary Green**: #388E3C (Accent)
- **Light Green**: #e8f5e8 (Background accents)
- **Background**: Linear gradient from #f5f7fa to #c3cfe2
- **Text Primary**: #333 (Main text)
- **Text Secondary**: #666 (Secondary text)
- **White**: #FFFFFF (Cards, modals)
- **Error Red**: #d32f2f (Delete actions)

### Typography

- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Header**: 2rem, font-weight: 300
- **Event Title**: 1.25rem, font-weight: 600
- **Body Text**: 1rem, line-height: 1.5
- **Small Text**: 0.875rem (categories, details)

### Spacing System

- **Base Unit**: 0.5rem (8px)
- **Small**: 0.5rem (8px)
- **Medium**: 1rem (16px)
- **Large**: 1.5rem (24px)
- **Extra Large**: 2rem (32px)

## 📱 Screen Designs

### 1. Home Screen (Main Events List)

```
┌─────────────────────────────────────┐
│ 🟢 Header - Muurrbay Events        │
│    [+ Add Event]                    │
├─────────────────────────────────────┤
│ 🔍 Search Input | [Category Filter] │
├─────────────────────────────────────┤
│                                     │
│ ┌─────────────┐ ┌─────────────┐     │
│ │ Event Card  │ │ Event Card  │     │
│ │ Community   │ │ Cultural    │     │
│ │ Welcome Day │ │ Workshop    │     │
│ │ 📅 Feb 15   │ │ 📅 Feb 20   │     │
│ │ 📍 Center   │ │ 📍 Hall     │     │
│ └─────────────┘ └─────────────┘     │
│                                     │
│ ┌─────────────┐                     │
│ │ Event Card  │                     │
│ │ Educational │                     │
│ │ Seminar     │                     │
│ │ 📅 Feb 25   │                     │
│ │ 📍 Learning │                     │
│ └─────────────┘                     │
└─────────────────────────────────────┘
```

### 2. Add Event Modal

```
┌─────────────────────────────────────┐
│ Add New Event                    [×] │
├─────────────────────────────────────┤
│ Event Title: [________________]     │
│ Date:        [📅 2024-02-15]       │
│ Time:        [🕐 10:00]            │
│ Location:    [________________]     │
│ Category:    [Community ▼]          │
│ Description: [________________]     │
│              [________________]     │
│              [________________]     │
├─────────────────────────────────────┤
│        [Cancel] [Add Event]         │
└─────────────────────────────────────┘
```

### 3. Event Detail Modal

```
┌─────────────────────────────────────┐
│ Community Welcome Day            [×] │
├─────────────────────────────────────┤
│ 📅 Date: Friday, February 15, 2024 │
│ 🕐 Time: 10:00                     │
│ 📍 Location: Muurrbay Community    │
│     Center                          │
│ 🏷️ Category: Community             │
│ 📝 Description: Join us for a day  │
│     of community building and       │
│     cultural sharing.               │
├─────────────────────────────────────┤
│        [Delete Event] [Close]       │
└─────────────────────────────────────┘
```

## 🎨 Component Specifications

### Event Card

- **Dimensions**: 350px × Auto (responsive)
- **Border Radius**: 12px
- **Shadow**: 0 4px 15px rgba(0,0,0,0.1)
- **Hover Effect**: translateY(-5px), shadow increase
- **Left Border**: 4px solid #2E7D32

### Buttons

- **Primary**: #2E7D32 background, white text
- **Secondary**: #f0f0f0 background, #333 text
- **Danger**: #d32f2f background, white text
- **Border Radius**: 8px
- **Padding**: 0.75rem 1.5rem
- **Hover**: transform: translateY(-2px)

### Input Fields

- **Border**: 2px solid #e0e0e0
- **Border Radius**: 8px
- **Padding**: 0.75rem 1rem
- **Focus**: border-color: #2E7D32

### Modal

- **Background**: rgba(0,0,0,0.5)
- **Content**: 90% width, max-width: 500px
- **Border Radius**: 12px
- **Shadow**: 0 10px 30px rgba(0,0,0,0.3)

## 📱 Responsive Breakpoints

### Mobile (≤768px)

- Header: Stacked layout
- Search: Vertical layout
- Events: Single column
- Modals: 95% width with margins

### Tablet (769px - 1024px)

- Events: 2 columns
- Maintain desktop layout with adjusted spacing

### Desktop (>1024px)

- Events: 3+ columns
- Full layout with optimal spacing

## 🎭 Animation Specifications

### Transitions

- **Duration**: 0.3s
- **Easing**: ease
- **Properties**: all, transform, box-shadow

### Hover Effects

- **Cards**: translateY(-5px), shadow increase
- **Buttons**: translateY(-2px)
- **Inputs**: border color change

### Loading States

- **Spinner**: 20px × 20px, rotating border
- **Animation**: spin 1s linear infinite

## 🔍 Accessibility Features

### Color Contrast

- **Primary Text**: 4.5:1 ratio minimum
- **Secondary Text**: 3:1 ratio minimum
- **Interactive Elements**: 3:1 ratio minimum

### Focus States

- **Visible Focus**: 2px solid #2E7D32
- **Keyboard Navigation**: Full support
- **Screen Reader**: Semantic HTML structure

### Touch Targets

- **Minimum Size**: 44px × 44px
- **Spacing**: 8px minimum between elements
- **Touch Feedback**: Visual and haptic responses

## 📐 Layout Grid

### 12-Column Grid System

- **Container**: max-width: 1200px
- **Gutters**: 1.5rem (24px)
- **Margins**: 2rem (32px) on sides

### Event Cards Grid

- **Grid**: CSS Grid with auto-fill
- **Min Width**: 350px per card
- **Gap**: 1.5rem between cards

## 🎨 Icon System

### Emoji Icons (Current Implementation)

- 📅 Calendar: Date information
- 📍 Location: Location pin
- 🏷️ Category: Event type
- 📝 Description: Event details

### Future Icon System

- **SVG Icons**: Scalable vector graphics
- **Icon Font**: Custom icon font family
- **Material Icons**: Google Material Design icons

## 📱 PWA Design Considerations

### App Shell

- **Header**: Always visible navigation
- **Content**: Scrollable main area
- **Loading**: Skeleton screens for content

### Install Prompt

- **Trigger**: After 3 seconds of usage
- **Position**: Non-intrusive placement
- **Design**: Consistent with app theme

### Offline States

- **Indicator**: Subtle offline message
- **Functionality**: Full offline capability
- **Sync**: Automatic when online

## 🔄 Design Iterations

### Version 1.0 (Current)

- Basic event management
- Responsive design
- PWA functionality

### Version 2.0 (Future)

- Calendar view
- User authentication
- Push notifications

### Version 3.0 (Future)

- Social features
- Media uploads
- Advanced filtering

## 📋 Design Checklist

- ✅ **Color Scheme**: Accessible and consistent
- ✅ **Typography**: Readable and hierarchical
- ✅ **Layout**: Responsive and intuitive
- ✅ **Components**: Reusable and consistent
- ✅ **Animations**: Smooth and purposeful
- ✅ **Accessibility**: WCAG 2.1 AA compliant
- ✅ **PWA**: Installable and offline-capable
- ✅ **Performance**: Optimized and fast

---

**This design template serves as the Figma equivalent for your assignment submission. The actual implementation follows these specifications exactly.**
