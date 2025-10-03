"use client"

import { useState, useMemo } from "react";
import type { Task } from "../types";
import TaskItem from "./task-item";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
}

type SortOption = "dueDate" | "priority";

const priorityOrder = { high: 1, medium: 2, low: 3 };

export default function TaskList({ tasks, onEdit, onDelete, onToggleComplete }: TaskListProps) {
  const [sortBy, setSortBy] = useState<SortOption>("priority");

  const { pendingTasks, completedTasks } = useMemo(() => {
    const pending = tasks.filter(task => !task.completed);
    const completed = tasks.filter(task => task.completed).sort((a, b) => (b.dueDate?.getTime() || 0) - (a.dueDate?.getTime() || 0));

    pending.sort((a, b) => {
        if (sortBy === 'priority') {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        if (sortBy === 'dueDate') {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return a.dueDate.getTime() - b.dueDate.getTime();
        }
        return 0;
    });

    return { pendingTasks: pending, completedTasks: completed };
  }, [tasks, sortBy]);

  return (
    <div className="space-y-8">
        <div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold font-headline">To Do ({pendingTasks.length})</h2>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground hidden sm:inline">Sort by</span>
                    <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="priority">Priority</SelectItem>
                            <SelectItem value="dueDate">Due Date</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            
            {pendingTasks.length > 0 ? (
                <div>
                    {pendingTasks.map(task => (
                        <TaskItem key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} onToggleComplete={onToggleComplete} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">You're all caught up!</p>
                </div>
            )}
        </div>
        
        {completedTasks.length > 0 && (
            <>
                <Separator />
                <Accordion type="single" collapsible defaultValue="completed-tasks">
                    <AccordionItem value="completed-tasks">
                        <AccordionTrigger className="text-2xl font-semibold font-headline">
                            Completed ({completedTasks.length})
                        </AccordionTrigger>
                        <AccordionContent className="pt-4">
                            {completedTasks.map(task => (
                                <TaskItem key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} onToggleComplete={onToggleComplete} />
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </>
        )}
    </div>
  );
}
