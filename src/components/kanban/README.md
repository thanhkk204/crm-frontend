# Generic Kanban Board Component

This directory contains a reusable and generic Kanban board component built with React, TypeScript, and dnd-kit.

## Components

- `KanbanBoard.tsx`: The main generic Kanban board container.
- `KanbanColumn.tsx`: Represents a single column in the board.
- `KanbanLeadCard.tsx`: An example implementation of a card, specific to Sales Activities. This is not used by the generic board directly but serves as a reference.

## How to Use

The `KanbanBoard` component is designed to be flexible and can be used to display any type of data that fits a column/card structure.

### 1. Define Your Data Types

First, define the type for your specific card data in `src/types/kanban.ts` or a relevant types file. The card type must have an `id` property of type `Id` (string | number).

Example for a "Task" card:

```typescript
// in src/types/kanban.ts or a new src/types/tasks.ts
export type TaskCardData = {
  id: Id;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  assignee: { name: string; avatar: string };
};
```

### 2. Prepare Your Columns Data

Structure your data as an array of `KanbanColumn<T>`, where `T` is your card data type.

```typescript
import type { KanbanColumn, TaskCardData } from '@/types/your-types';

const initialTaskColumns: KanbanColumn<TaskCardData>[] = [
  {
    id: 'todo',
    title: 'To Do',
    cards: [
      {
        id: 'task-1',
        title: 'Design new logo',
        description: 'A description',
        priority: 'High',
        assignee: { name: 'John', avatar: '/avatar.png' },
      },
      // ... other tasks
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    cards: [
      // ... other tasks
    ],
  },
  // ... other columns
];
```

### 3. Implement the Kanban Board in Your Component

In the component where you want to display the board, import `KanbanBoard` and manage the state for your columns.

```tsx
'use client';

import type { KanbanColumn, TaskCardData } from '@/types/your-types';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';
import KanbanBoard from '@/components/kanban/kanban-board';

// Create a specific card component for your data type
const TaskCard = ({ card }: { card: TaskCardData }) => {
  const { attributes, listeners, setNodeRef, transform, transition }
    = useSortable({
      id: card.id,
      data: { type: 'Card', card },
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Remember to use the useSortable hook as shown in KanbanLeadCard.tsx
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <h3>{card.title}</h3>
      <p>{card.description}</p>
      <span>{card.priority}</span>
    </div>
  );
};

const MyTasksPage = () => {
  const [taskColumns, setTaskColumns]
    = useState<KanbanColumn<TaskCardData>[]>(initialTaskColumns);

  // Callback to handle state changes from the board
  const handleColumnsChange = (newColumns: KanbanColumn<TaskCardData>[]) => {
    setTaskColumns(newColumns);
    // Optional: Call an API to save the new state
  };

  // Function to render a single card
  const renderTaskCard = (cardData: TaskCardData) => {
    return <TaskCard key={cardData.id} card={cardData} />;
  };

  return (
    <div>
      <h1>My Tasks</h1>
      <KanbanBoard
        columns={taskColumns}
        onColumnsChange={handleColumnsChange}
        renderCard={renderTaskCard}
      />
    </div>
  );
};

export default MyTasksPage;
```

### Props for `KanbanBoard`

- `columns: KanbanColumn<T>[]` (required): An array of column data.
- `onColumnsChange: (newColumns: KanbanColumn<T>[]) => void` (required): A callback function that is triggered whenever the user finishes a drag-and-drop operation. It receives the updated array of columns.
- `renderCard: (cardData: T) => React.ReactNode` (required): A function that takes a single card's data and returns the React component to render for that card.
