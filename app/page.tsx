"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Task } from "./types";
import TaskList from "./components/task-list";
import TaskForm from "./components/task-form";
import type { TaskFormValues } from "./components/task-form";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      description: "Design the landing page hero section",
      dueDate: new Date(new Date().setDate(new Date().getDate() + 2)),
      priority: "high",
      completed: false,
    },
    {
      id: "2",
      description: "Develop the API for user authentication",
      dueDate: new Date(new Date().setDate(new Date().getDate() + 5)),
      priority: "medium",
      completed: false,
    },
    {
      id: "3",
      description: "Fix bug #1024 - Button not responsive on mobile",
      dueDate: new Date(new Date().setDate(new Date().getDate() - 1)),
      priority: "high",
      completed: true,
    },
    {
      id: "4",
      description: "Write documentation for the new feature",
      dueDate: undefined,
      priority: "low",
      completed: false,
    },
  ]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const handleOpenDialogForEdit = (task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleOpenDialogForNew = () => {
    setEditingTask(undefined);
    setDialogOpen(true);
  };
  
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingTask(undefined);
  }

  const handleTaskSubmit = (data: TaskFormValues) => {
    if (editingTask) {
      // Update existing task
      setTasks(tasks.map(task => 
        task.id === editingTask.id ? { ...task, ...data } : task
      ));
    } else {
      // Add new task
      const newTask: Task = {
        id: new Date().getTime().toString(),
        ...data,
        completed: false,
      };
      setTasks([newTask, ...tasks]);
    }
    handleCloseDialog();
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleToggleComplete = (taskId: string) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="min-h-screen w-full">
      <main className="container mx-auto p-4 md:p-8">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
            Task Track
          </h1>
          <Button onClick={handleOpenDialogForNew}>
            <Plus className="mr-2 h-4 w-4" /> Add Task
          </Button>
        </header>

        <TaskList
          tasks={tasks}
          onEdit={handleOpenDialogForEdit}
          onDelete={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
        />

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => {
              e.preventDefault();
            }}>
            <DialogHeader>
              <DialogTitle>{editingTask ? "Edit Task" : "Add a new task"}</DialogTitle>
            </DialogHeader>
            <TaskForm 
              onSubmit={handleTaskSubmit}
              task={editingTask}
              onClose={handleCloseDialog}
            />
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
