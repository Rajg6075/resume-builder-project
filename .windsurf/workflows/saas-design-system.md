---
description: Resume Builder SaaS - Full UX/UI Design System & Architecture
---

# Resume Builder Pro - SaaS Design System & Architecture

## 1. Design Philosophy

### Aesthetic Direction: **Refined Professionalism with Editorial Flair**
- **Tone**: Sophisticated, trustworthy, modern editorial
- **Inspiration**: High-end magazine layouts (Monocle, Kinfolk) + Swiss design precision
- **Differentiation**: Not another purple-gradient AI tool. Clean, confident, human-centric.

### Core Principles
1. **Breathing Room**: Generous whitespace, intentional negative space
2. **Typography Hierarchy**: Distinctive font pairing with clear visual hierarchy
3. **Intentional Motion**: Purposeful animations that guide, not distract
4. **Contextual Color**: Meaningful color usage, not decorative noise

---

## 2. Design System

### Typography

**Primary Display Font**: `Playfair Display` (serif)
- Use for: Headlines, hero text, brand moments
- Weight: 600-700
- Style: Elegant, authoritative, editorial

**Secondary UI Font**: `Plus Jakarta Sans` (sans-serif)
- Use for: Body text, UI elements, navigation
- Weight: 400-600
- Style: Modern, highly legible, friendly

**Monospace Accent**: `JetBrains Mono`
- Use for: Code snippets, technical details, timestamps

### Typography Scale
```
--text-xs: 0.75rem;     /* 12px - Captions, labels */
--text-sm: 0.875rem;    /* 14px - Small text, metadata */
--text-base: 1rem;      /* 16px - Body text */
--text-lg: 1.125rem;    /* 18px - Lead paragraphs */
--text-xl: 1.25rem;     /* 20px - Subheadings */
--text-2xl: 1.5rem;     /* 24px - Section titles */
--text-3xl: 1.875rem;   /* 30px - Page titles */
--text-4xl: 2.25rem;    /* 36px - Hero headlines */
--text-5xl: 3rem;       /* 48px - Major headlines */
--text-6xl: 3.75rem;    /* 60px - Display text */
```

### Spacing System (8px Base)
```
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
```

### Color Palette

**Primary Colors**
```
--color-primary-50: #f0f9ff;
--color-primary-100: #e0f2fe;
--color-primary-200: #bae6fd;
--color-primary-300: #7dd3fc;
--color-primary-400: #38bdf8;
--color-primary-500: #0ea5e9;   /* Main brand blue */
--color-primary-600: #0284c7;
--color-primary-700: #0369a1;
--color-primary-800: #075985;
--color-primary-900: #0c4a6e;
```

**Neutral Scale**
```
--color-neutral-50: #fafafa;
--color-neutral-100: #f5f5f5;
--color-neutral-200: #e5e5e5;
--color-neutral-300: #d4d4d4;
--color-neutral-400: #a3a3a3;
--color-neutral-500: #737373;
--color-neutral-600: #525252;
--color-neutral-700: #404040;
--color-neutral-800: #262626;
--color-neutral-900: #171717;
```

**Semantic Colors**
```
--color-success: #10b981;
--color-warning: #f59e0b;
--color-error: #ef4444;
--color-info: #3b82f6;
```

**Dark Mode Mapping**
```
--bg-primary: var(--color-neutral-50);     /* Light: near white */
--bg-primary-dark: var(--color-neutral-900); /* Dark: near black */
--bg-secondary: var(--color-neutral-100);
--bg-secondary-dark: var(--color-neutral-800);
--text-primary: var(--color-neutral-900);
--text-primary-dark: var(--color-neutral-50);
--text-secondary: var(--color-neutral-600);
--text-secondary-dark: var(--color-neutral-400);
```

### Component Specifications

#### Buttons

**Primary Button**
```
- Background: var(--color-primary-600)
- Text: white
- Padding: 12px 24px
- Border-radius: 8px
- Font-weight: 600
- Hover: Background var(--color-primary-700), translateY(-1px)
- Active: translateY(0), background var(--color-primary-800)
- Shadow: 0 4px 14px rgba(14, 165, 233, 0.25)
- Transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1)
```

**Secondary Button**
```
- Background: transparent
- Border: 1px solid var(--color-neutral-300)
- Text: var(--color-neutral-700)
- Hover: Background var(--color-neutral-100)
```

**Danger Button (Logout)**
```
- Background: var(--color-error)
- Text: white
- Hover: Background #dc2626 (darker red)
```

#### Cards
```
- Background: white
- Border-radius: 12px
- Border: 1px solid var(--color-neutral-200)
- Shadow: 0 1px 3px rgba(0, 0, 0, 0.05)
- Padding: 24px
- Hover: Shadow 0 4px 12px rgba(0, 0, 0, 0.08), translateY(-2px)
```

#### Inputs
```
- Height: 44px
- Padding: 0 16px
- Border: 1px solid var(--color-neutral-300)
- Border-radius: 8px
- Focus: Border var(--color-primary-500), ring 3px var(--color-primary-100)
- Transition: 150ms ease
```

#### Avatar
```
- Sizes: sm(32px), md(40px), lg(48px), xl(64px)
- Border-radius: 50%
- Border: 2px solid white
- Shadow: 0 2px 4px rgba(0, 0, 0, 0.1)
```

---

## 3. Page Layout Architecture

### Navigation Structure

**Main Navigation (Authenticated)**
```
[Logo: Resume Builder Pro]                    [Dashboard] [My Resumes] [Templates] [Avatar Dropdown]
                                                   ↑
                                              Dropdown:
                                              - Profile
                                              - Settings  
                                              - Billing
                                              - Help
                                              - Logout
```

**Avatar Dropdown Menu**
- Position: Right-aligned, below avatar
- Width: 200px
- Items: Icon + Label format
- Divider between sections
- Hover: Background highlight

### Page Templates

**Dashboard Layout**
```
[Header]
  |
[Welcome Section] - "Welcome back, [Name]" + Quick stats
  |
[Resume Cards Grid] - 3 columns, recent resumes
  |
[Action Bar] - Create new + Browse templates
  |
[Activity Feed] - Recent actions, tips
```

**My Resumes Page**
```
[Header + Search/Filter Bar]
  |
[Resume List/Grid Toggle]
  |
[Resume Cards]
  - Thumbnail preview
  - Title, last edited
  - Status badges (Draft, Published)
  - Actions: Edit, Duplicate, Delete, Download
  |
[Empty State] - First-time user guidance
```

**Settings Page**
```
[Tab Navigation]
  - Profile
  - Account
  - Notifications
  - Billing
  - Appearance
  |
[Content Area]
```

---

## 4. Animation & Motion Guidelines

### Page Transitions
- Duration: 300ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Effect: Fade + slight translateY(8px → 0)

### Micro-interactions

**Button Hover**
```css
transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
transform: translateY(-1px);
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
```

**Card Hover**
```css
transition: all 250ms ease;
transform: translateY(-2px);
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
```

**Dropdown Open**
```css
animation: dropdownIn 200ms ease;
@keyframes dropdownIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

**Staggered Page Load**
- Each section delays by 50ms
- Creates "waterfall" reveal effect

---

## 5. Backend Architecture

### Database Schema (PostgreSQL)

**Users Table**
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(500),
    subscription_tier VARCHAR(50) DEFAULT 'free',
    subscription_status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);
```

**Resumes Table**
```sql
CREATE TABLE resumes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    data JSONB NOT NULL,
    template VARCHAR(100) DEFAULT 'modern',
    status VARCHAR(50) DEFAULT 'draft',
    is_public BOOLEAN DEFAULT FALSE,
    public_url VARCHAR(500),
    view_count INTEGER DEFAULT 0,
    download_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Subscriptions Table**
```sql
CREATE TABLE subscriptions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    stripe_customer_id VARCHAR(255),
    stripe_subscription_id VARCHAR(255),
    plan VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    current_period_start TIMESTAMP,
    current_period_end TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### API Structure

**Authentication Routes**
```
POST /auth/register
POST /auth/login
POST /auth/logout
POST /auth/refresh
POST /auth/forgot-password
POST /auth/reset-password
GET  /auth/me
```

**User Routes**
```
GET    /users/me
PUT    /users/me
PUT    /users/me/password
PUT    /users/me/avatar
DELETE /users/me
```

**Resume Routes**
```
GET    /resumes              - List user's resumes
POST   /resumes              - Create new resume
GET    /resumes/:id          - Get single resume
PUT    /resumes/:id          - Update resume
DELETE /resumes/:id          - Delete resume
POST   /resumes/:id/duplicate - Duplicate resume
POST   /resumes/:id/export   - Export to PDF/JSON
GET    /resumes/:id/preview  - Public preview (if public)
```

**Settings Routes**
```
GET /settings
PUT /settings/notifications
PUT /settings/appearance
```

### Security Implementation

**JWT Token Strategy**
- Access Token: 15 minutes, HTTP-only cookie
- Refresh Token: 7 days, HTTP-only cookie, stored in DB
- CSRF protection on state-changing operations

**Rate Limiting**
```
Authentication: 5 attempts per 15 minutes
API General: 100 requests per minute
Export/PDF: 10 requests per hour
```

---

## 6. SaaS Features

### Subscription Tiers

**Free Tier**
- 1 resume
- Basic templates (2)
- PDF export
- Watermark on exports

**Pro Tier ($9/month)**
- Unlimited resumes
- All templates (10+)
- No watermark
- Custom domain for public links
- Analytics dashboard

**Team Tier ($29/month)**
- Everything in Pro
- Up to 5 team members
- Shared templates
- Admin controls
- Priority support

### Feature Flags
- Enable/disable features per tier
- A/B testing capability
- Gradual rollouts

---

## 7. File Organization

### Frontend Structure
```
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Dashboard shell with nav
│   │   ├── page.tsx                # Dashboard home
│   │   ├── resumes/
│   │   │   ├── page.tsx            # My Resumes list
│   │   │   └── [id]/
│   │   │       └── edit/page.tsx   # Resume editor
│   │   ├── settings/
│   │   │   ├── page.tsx            # Settings tabs
│   │   │   ├── profile/page.tsx
│   │   │   ├── account/page.tsx
│   │   │   ├── notifications/page.tsx
│   │   │   └── billing/page.tsx
│   │   └── templates/page.tsx
│   ├── api/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                         # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Avatar.tsx
│   │   ├── Dropdown.tsx
│   │   └── Modal.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── features/
│   │   ├── resume/
│   │   │   ├── ResumeCard.tsx
│   │   │   ├── ResumeEditor.tsx
│   │   │   └── ResumePreview.tsx
│   │   └── user/
│   │       ├── UserDropdown.tsx
│   │       └── ProfileForm.tsx
│   └── providers/
│       └── AuthProvider.tsx
├── lib/
│   ├── api.ts
│   ├── utils.ts
│   └── constants.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useResumes.ts
│   └── useUser.ts
├── types/
│   └── index.ts
└── public/
    └── fonts/
```

### Backend Structure
```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── resume.py
│   │   └── subscription.py
│   ├── routers/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── users.py
│   │   ├── resumes.py
│   │   └── settings.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth_service.py
│   │   ├── resume_service.py
│   │   ├── pdf_service.py
│   │   └── stripe_service.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── resume.py
│   │   └── auth.py
│   └── utils/
│       ├── __init__.py
│       ├── security.py
│       ├── email.py
│       └── validators.py
├── migrations/
├── tests/
├── .env
└── requirements.txt
```

---

## 8. Implementation Checklist

### Phase 1: Foundation
- [ ] Set up design system (colors, typography, spacing)
- [ ] Create base UI components
- [ ] Implement dark mode toggle
- [ ] Set up API client

### Phase 2: Authentication
- [ ] Update login/register pages with new design
- [ ] Implement JWT with refresh tokens
- [ ] Create auth context/provider
- [ ] Add protected routes

### Phase 3: Core Features
- [ ] Create resume editor with new UI
- [ ] Implement resume list/grid view
- [ ] Add PDF export service
- [ ] Create template gallery

### Phase 4: User Experience
- [ ] Build avatar dropdown component
- [ ] Create settings pages
- [ ] Implement profile management
- [ ] Add resume history/versions

### Phase 5: SaaS Features
- [ ] Integrate Stripe payments
- [ ] Implement subscription checks
- [ ] Add usage limits
- [ ] Create admin dashboard

---

## 9. Quality Standards

### Accessibility (WCAG 2.1 AA)
- Keyboard navigation support
- Screen reader compatible
- Color contrast ratios met
- Focus indicators visible
- Alt text for images

### Performance
- First Contentful Paint < 1.5s
- Time to Interactive < 3.5s
- Lighthouse score > 90
- Bundle size monitoring

### Browser Support
- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Android (last 2 versions)
