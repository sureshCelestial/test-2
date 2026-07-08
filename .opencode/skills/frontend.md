# Frontend Skill

## When to Use

Building React components, pages, or UI features.

## Checklist

- [ ] Define TypeScript types/interfaces
- [ ] Create component with props interface
- [ ] Add to route config (if page)
- [ ] Connect to API via React Query
- [ ] Add loading/error states
- [ ] Write component tests
- [ ] Verify responsive design

## File Paths

```
client/src/pages/{PageName}.tsx
client/src/components/{ComponentName}.tsx
client/src/hooks/use{HookName}.ts
client/src/services/{resource}.service.ts
client/src/types/{resource}.types.ts
```

## Component Pattern

```typescript
// Functional component with explicit props
interface HabitCardProps {
  habit: Habit;
  onLog: (id: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onLog }) => {
  // Hooks at top
  // Event handlers
  // Render
};
```

## API Integration

```typescript
// Use React Query for data fetching
const { data, isLoading, error } = useQuery({
  queryKey: ['habits'],
  queryFn: habitService.getAll,
});
```
