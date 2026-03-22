# MacroSnap

## Current State
New project. Empty backend actor. No frontend yet.

## Requested Changes (Diff)

### Add
- Food photo upload feature (user picks a photo from device)
- Calorie estimation display for the uploaded food photo
- Protein estimation display for the uploaded food photo
- Simple, fast, single-page UI focused only on calories and protein
- Backend endpoint to store/log photo analysis results

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Backend: store food analysis logs (photo reference, calories, protein, timestamp)
2. Frontend: photo upload UI, display estimated calories and protein after upload
3. Use simulated/mock nutrition analysis (no external API available) with realistic estimates based on food category
4. Clean, minimal single-page app focused on speed and simplicity
