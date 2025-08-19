# TextStyleEditor V2 Transfer Guide

## 📁 Files to Transfer

### Core TextStyleEditor V2 Components
Copy the entire `TextStyleEditor` directory and its contents:

```
Source: app/custom_pages/components/sections/TextStyleEditor/
Target: [PROJECT]/app/custom_pages/components/sections/TextStyleEditor/

Files to copy:
├── index.tsx                    # Main TextStyleEditor component
├── types.ts                     # TypeScript interfaces and types
├── utils.ts                     # Utility functions (textStyleToCSS, etc.)
├── presets.ts                   # Style presets data
├── TypographyControls.tsx       # Typography controls tab
├── ColorControls.tsx            # Color and gradient controls tab
├── EffectsControls.tsx          # Shadow, outline, effects tab
├── StylePresets.tsx             # Preset selection component
└── LivePreview.tsx              # Live preview component
```

### Backward Compatibility Layer
```
Source: app/custom_pages/components/sections/TextStyleEditor.tsx
Target: [PROJECT]/app/custom_pages/components/sections/TextStyleEditor.tsx
```

## 🔧 Required Dependencies

### Shadcn/UI Components
Ensure these UI components are installed in the target project:

```bash
# Core components (required)
npx shadcn-ui@latest add button
npx shadcn-ui@latest add label
npx shadcn-ui@latest add input
npx shadcn-ui@latest add card
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add collapsible
npx shadcn-ui@latest add select
npx shadcn-ui@latest add slider
npx shadcn-ui@latest add switch
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add textarea
```

### Icon Library
```bash
# Lucide React icons (required)
npm install lucide-react
```

### Utility Dependencies
```bash
# Class name utility (usually already installed)
npm install clsx class-variance-authority
```

## 📋 Integration Checklist

### 1. Copy Files
- [ ] Copy entire `TextStyleEditor/` directory
- [ ] Copy `TextStyleEditor.tsx` compatibility layer
- [ ] Verify all 9 files are present

### 2. Verify Dependencies
- [ ] Check all shadcn/ui components are installed
- [ ] Verify `lucide-react` is available
- [ ] Ensure `@/lib/utils` exists with `cn` function

### 3. Test Import
- [ ] Try importing: `import { TextStyleEditor } from './TextStyleEditor'`
- [ ] Verify TypeScript compilation
- [ ] Check for any missing dependencies

## 🚀 What to Tell Me in Each Project

When you're ready to integrate TextStyleEditor V2 in a new project, provide me with:

### Project Context
```
"I've copied the TextStyleEditor V2 files to [Root Page Package/Multi Page Package]. 
Please help me integrate it by updating existing TextStyleEditor usage."
```

### Specific Information Needed
1. **Project Type**: "This is the [Root Page Package/Multi Page Package]"
2. **Current Usage**: "TextStyleEditor is currently used in these components: [list components]"
3. **Any Errors**: "I'm getting these errors: [paste error messages]"
4. **Integration Goal**: "I want to [replace existing/add new] TextStyleEditor usage"

### Example Request
```
"I've transferred TextStyleEditor V2 to the Root Page Package. The files are copied to:
- app/custom_pages/components/sections/TextStyleEditor/ (all 9 files)
- app/custom_pages/components/sections/TextStyleEditor.tsx (compatibility layer)

Current TextStyleEditor usage is in:
- HeroSection.tsx
- TextSection.tsx  
- CTASection.tsx

Please help me update these components to use TextStyleEditor V2 and fix any integration issues."
```

## 🔍 Common Integration Tasks

### Update Existing Components
I'll help you:
- Replace old TextStyleEditor imports
- Update component props and interfaces
- Migrate existing text styles to V2 format
- Fix any TypeScript errors
- Test the new functionality

### Add Modal Support (if needed)
If components need modal-based TextStyleEditor (like InfoCardSection):
- Add modal state management
- Create "Edit Text Style" buttons
- Implement modal overlay system

### Verify Backward Compatibility
- Test existing text styles still work
- Ensure no visual regressions
- Validate style persistence

## ⚠️ Potential Issues to Watch For

### Missing Dependencies
- **Error**: `Cannot resolve '@/components/ui/[component]'`
- **Solution**: Install missing shadcn/ui components

### Import Path Issues
- **Error**: `Cannot resolve './TextStyleEditor'`
- **Solution**: Verify file paths match project structure

### TypeScript Errors
- **Error**: Type mismatches with existing interfaces
- **Solution**: Use migration functions or update interfaces

### Style Conflicts
- **Issue**: Existing styles look different
- **Solution**: Use backward compatibility layer

## 📋 Complete List of Components Using TextStyleEditor

### Landing Page Package (Current Project)
The following components currently use TextStyleEditor and will need integration:

#### ✅ **Already Updated to V2 (Modal System)**
- **InfoCardSection.tsx** - Uses modal-based TextStyleEditor V2 for cards, main title, and description

#### 🔄 **Need V2 Integration (Inline Usage)**
1. **QuoteSection.tsx** - Quote text style + Author text style
2. **MediaTextSection.tsx** - Title text style + Description text style
3. **FeatureSection.tsx** - Description text style
4. **GallerySection.tsx** - Title text style + Description text style
5. **TextSection.tsx** - Main text style
6. **HeroSection.tsx** - Title text style + Subtitle text style
7. **FeatureCardGridSection.tsx** - Individual card text styles
8. **MediaTextColumnsSection.tsx** - Title text style + Description text style
9. **HeroSectionResponsive.tsx** - Title and subtitle text styles
10. **CTASection.tsx** - Title text style + Description text style
11. **HeadingSection.tsx** - Heading text style

#### ❌ **No TextStyleEditor Usage**
- TwoColumnTextSection.tsx (no text styling)
- DividerSection.tsx (no text content)
- FooterSection.tsx (basic text, no styling)
- PrivacySection.tsx (basic text, no styling)

### Root Page Package (Target Project)
Expected components that likely use TextStyleEditor:
- HeroSection variants
- TextSection variants
- FeatureSection variants
- Any section with customizable text

### Multi Page Package (Target Project)
Expected components that likely use TextStyleEditor:
- Page-specific hero sections
- Content sections with text
- Navigation components with styled text
- Any section with customizable typography

## 📞 Ready for Integration?

Once you've copied the files and verified dependencies, just tell me:

1. **Which project** you're working on
2. **What components** currently use TextStyleEditor
3. **Any errors** you're encountering
4. **Your integration goals**

I'll provide step-by-step guidance to get TextStyleEditor V2 working perfectly in your project! 🎨✨
