"use client";
import { useState } from "react";
import { useTasks } from "@/lib/hooks/useTasks";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { DropResult } from "@hello-pangea/dnd";

export default function TasksPage() {
  const { tasks, addTask, toggleTask, deleteTask, reorderTasks, loading } = useTasks();
  const [newTitle, setNewTitle] = useState("");

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    reorderTasks(result.source.index, result.destination.index);
  };

  const handleAdd = () => {
    if (newTitle.trim()) {
      addTask(newTitle);
      setNewTitle("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="mt-2 text-slate-600">
            Capture work, drag priorities into place, and close the loop quickly.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="New task..."
            className="h-11 min-w-[16rem] rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-400"
          />
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4" /> Add task
          </Button>
        </div>
      </div>

      {loading && <Card className="p-6 text-sm text-slate-500">Loading your tasks...</Card>}

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="tasks">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
              <AnimatePresence>
                {tasks.map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Card className="group flex items-center justify-between p-4">
                            <div className="flex flex-1 items-center gap-3">
                              <button onClick={() => toggleTask(task.id, !task.completed)}>
                                {task.completed ? (
                                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                                ) : (
                                  <Circle className="h-5 w-5 text-slate-400" />
                                )}
                              </button>
                              <span className={task.completed ? "text-slate-400 line-through" : ""}>
                                {task.title}
                              </span>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => deleteTask(task.id)}>
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </Card>
                        </motion.div>
                      </div>
                    )}
                  </Draggable>
                ))}
              </AnimatePresence>
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {tasks.length === 0 && (
        <Card className="p-12 text-center text-slate-500">
          No tasks yet. Add your first task above.
        </Card>
      )}
    </div>
  );
}
