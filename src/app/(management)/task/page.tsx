"use client";
import React, { useCallback, useEffect, useState } from "react";
import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, PlusCircle, SearchIcon, Trash2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TaskFormDialog from "@/components/dialog/task-dialog";
import { Category, Task } from "@/types/task";
import { toast } from "sonner";
import CategoryFormDialog from "@/components/dialog/category-dialog";
import { Badge } from "@/components/ui/badge";
import AlertDialogDelete from "@/components/alert-dialog";

export default function TaskPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // filter state
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState<string | undefined>();
  const [status, setStatus] = useState<string | undefined>();
  const [category, setCategory] = useState<string | undefined>();

  const fetchTasks = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (priority) params.append("priority", priority);
      if (status) params.append("status", status);
      if (category) params.append("category", category);

      const res = await fetch(`/api/task?${params.toString()}`);
      if (!res.ok) toast.error("Failed to fetch tasks");
      const result = await res.json();
      setTasks(result.data || []);
      console.log("Data", result.data);
    } catch (error) {
      console.error(error);
    }
  }, [search, priority, status, category]);

  const fetchCategory = useCallback(async () => {
    try {
      const res = await fetch("/api/category");
      if (!res.ok) toast.error("Failed to fetch categories");
      const result = await res.json();
      setCategories(result.data || []);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([fetchCategory(), fetchTasks()]);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [fetchTasks, fetchCategory]);

  return (
    <div>
      {/* Heading */}
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-primary mb-2">
        Task Management
      </h1>
      <h4 className="scroll-m-20 text-center text-lg font-medium text-muted-foreground mb-6">
        Easily organize, track, and manage all your tasks in one place.
      </h4>

      {/* Toolbar */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-2 ">
          <ButtonGroup className="w-80">
            <Input placeholder="Search task..." onChange={(e) => setSearch(e.target.value)} />
            <Button variant="outline" aria-label="Search">
              <SearchIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup className="w-80">
            <Select
              defaultValue="ALL"
              onValueChange={(val) => setCategory(val === "ALL" ? undefined : val)}>
              <SelectTrigger className="w-50">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Task Category</SelectLabel>
                  <SelectItem value="ALL">All</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id.toString()}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select
              defaultValue="ALL"
              onValueChange={(val) => setPriority(val === "ALL" ? undefined : val)}>
              <SelectTrigger className="w-50">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Task Priority</SelectLabel>
                  <SelectItem value="ALL">All</SelectItem>
                  <SelectItem value="HIGH">High</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="LOW">Low</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select
              defaultValue="ALL"
              onValueChange={(val) => setStatus(val === "ALL" ? undefined : val)}>
              <SelectTrigger className="w-50">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Task Status</SelectLabel>
                  <SelectItem value="ALL">All</SelectItem>
                  <SelectItem value="DONE">Done</SelectItem>
                  <SelectItem value="ON_GOING">On Going</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="CANCELED">Canceled</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </ButtonGroup>
        </div>
        <div className="flex space-x-2">
          <CategoryFormDialog
            title="Create Category"
            method="create"
            trigger={
              <Button>
                <PlusCircle />
                Add Category
              </Button>
            }
            onSuccess={fetchCategory}
          />
          <TaskFormDialog
            title="Create Task"
            method="create"
            trigger={
              <Button>
                <PlusCircle />
                Add Task
              </Button>
            }
            onSuccess={fetchTasks}
          />
        </div>
      </div>

      {/* Task Data */}

      <div className="w-full overflow-x-auto rounded-md border mt-8">
        <Table>
          <TableHeader className="bg-primary ">
            <TableRow>
              <TableHead className="text-center text-primary-foreground">Title</TableHead>
              <TableHead className="text-center text-primary-foreground">Description</TableHead>
              <TableHead className="text-center text-primary-foreground">Category</TableHead>
              <TableHead className="text-center text-primary-foreground">Priority</TableHead>
              <TableHead className="text-center text-primary-foreground">Status</TableHead>
              <TableHead className="text-center text-primary-foreground">Due Date</TableHead>
              <TableHead className="text-center text-primary-foreground">Created At</TableHead>
              <TableHead className="text-center text-primary-foreground">Updated At</TableHead>
              <TableHead className="text-center text-primary-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center text-muted-foreground py-4">
                  No Task found.
                </TableCell>
              </TableRow>
            ) : (
              tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.title}</TableCell>
                  <TableCell className="max-w-xs whitespace-normal wrap-break-words">
                    {task.description}
                  </TableCell>
                  {/* Category */}
                  <TableCell>
                    <Badge className="w-full">{task.category?.name}</Badge>
                  </TableCell>

                  {/* Priority */}
                  <TableCell>
                    {task.priority === "HIGH" && (
                      <Badge className="w-full bg-red-500 hover:bg-red-600 text-white">High</Badge>
                    )}
                    {task.priority === "MEDIUM" && (
                      <Badge className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                        Medium
                      </Badge>
                    )}
                    {task.priority === "LOW" && (
                      <Badge className="w-full bg-green-500 hover:bg-green-600 text-white">
                        Low
                      </Badge>
                    )}
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    {task.status === "DONE" && (
                      <Badge className="w-full bg-green-600 hover:bg-green-700 text-white">
                        DONE
                      </Badge>
                    )}
                    {task.status === "ON_PROGRESS" && (
                      <Badge className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                        On Progress
                      </Badge>
                    )}

                    {task.status === "PENDING" && (
                      <Badge className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                        Pending
                      </Badge>
                    )}
                    {task.status === "CANCELED" && (
                      <Badge className="w-full bg-red-400 hover:bg-red-500 text-white">
                        Canceled
                      </Badge>
                    )}
                  </TableCell>

                  <TableCell className="text-center">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-center">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-center">
                    {new Date(task.updatedAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-center space-x-2">
                      <TaskFormDialog
                        title="Edit Task"
                        method="edit"
                        defaultValue={{
                          id: task.id,
                          title: task.title,
                          description: task.description,
                          dueDate: task.dueDate,
                          priority: task.priority,
                          status: task.status,
                          category: task.category?.id,
                        }}
                        trigger={
                          <Button variant="default">
                            <Pencil /> Edit
                          </Button>
                        }
                        onSuccess={fetchTasks}
                      />
                      <AlertDialogDelete
                        trigger={
                          <Button variant="destructive">
                            <Trash2 /> Delete
                          </Button>
                        }
                        apiUrl="/api/task"
                        itemId={task.id}
                        onSuccess={fetchTasks}
                        title="Delete Task"
                        description={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
