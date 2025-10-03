"use client"

import { format, isPast } from "date-fns";
import { Pencil, Trash2, Calendar } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Task, TaskPriority } from "../types";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
}

const priorityBadgeVariants: { [key in TaskPriority]: "destructive" | "secondary" | "outline" } = {
    high: "destructive",
    medium: "secondary",
    low: "outline"
}

export default function TaskItem({ task, onEdit, onDelete, onToggleComplete }: TaskItemProps) {
  const isOverdue = task.dueDate && !task.completed ? isPast(task.dueDate) : false;

  return (
    <Card className={cn(
        "mb-4 transition-all duration-300",
        task.completed ? "bg-card/50" : "bg-card"
    )}>
      <CardContent className="p-4 flex items-center gap-4">
        <div className="flex items-center flex-1 gap-4">
          <Checkbox
            id={`task-${task.id}`}
            checked={task.completed}
            onCheckedChange={() => onToggleComplete(task.id)}
            aria-label={`Mark task '${task.description}' as ${task.completed ? 'incomplete' : 'complete'}`}
          />
          <div className="grid gap-1">
            <label
              htmlFor={`task-${task.id}`}
              className={cn(
                "font-medium cursor-pointer transition-all",
                task.completed ? "line-through text-muted-foreground" : "text-foreground"
              )}
            >
              {task.description}
            </label>
            {task.dueDate && (
              <div className={cn(
                "flex items-center text-xs",
                isOverdue ? "text-destructive" : "text-muted-foreground"
              )}>
                <Calendar className="mr-1.5 h-3 w-3" />
                {format(task.dueDate, "MMM d, yyyy")}
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant={priorityBadgeVariants[task.priority]} className="capitalize hidden sm:inline-flex">
                {task.priority}
            </Badge>

            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => onEdit(task)} className="h-8 w-8">
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit Task</span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Edit Task</p>
                    </TooltipContent>
                </Tooltip>

                <AlertDialog>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Delete Task</span>
                                </Button>
                            </AlertDialogTrigger>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Delete Task</p>
                        </TooltipContent>
                    </Tooltip>
                    <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this task.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => onDelete(task.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </TooltipProvider>

        </div>
      </CardContent>
    </Card>
  );
}
