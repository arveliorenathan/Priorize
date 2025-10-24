"use client";
import React, { useCallback, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, PlusCircle, Trash } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import ScheduleFormDialog from "@/components/dialog/schedule-dialog";
import { Schedule } from "@/types/schedule";
import AlertDialogDelete from "@/components/alert-dialog";

export default function WeeklyPlanner() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  const fetchSchedules = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/schedule");
      if (res.ok) {
        const result = await res.json();
        setSchedules(result.data || []);
        console.log("Fetched schedules:", result.data);
      } else {
        setSchedules([]);
      }
    } catch (error) {
      console.error("Fetch Schedule Error:", error);
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSchedules();
  }, [fetchSchedules]);

  const handleToggleComplete = (taskId: string) => {
    setCompletedTasks((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  const defaultDays: string[] = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div>
      {/* Heading */}
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-primary mb-2">
        Weekly Schedule Planning
      </h1>
      <h4 className="scroll-m-20 text-center text-lg font-medium text-muted-foreground mb-6">
        Plan your week with ease, stay organized, and keep track of every task in one place.
      </h4>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {defaultDays.map((day) => {
          const normalizedDay = day.toUpperCase();
          const daySchedules = schedules.filter((task) => task.day.toUpperCase() === normalizedDay);

          return (
            <Card key={day} className="w-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{day}</CardTitle>
                    <CardDescription>Tasks scheduled for {day}</CardDescription>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">
                    {daySchedules.length} {daySchedules.length === 1 ? "Task" : "Tasks"}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {loading ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Loading...</p>
                ) : daySchedules.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No tasks available. 🎉
                  </p>
                ) : (
                  <ul className="space-y-2 ">
                    {daySchedules.map((task) => (
                      <li
                        key={task.id}
                        className="flex items-center justify-between rounded-lg border p-3 bg-primary text-primary-foreground">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            checked={completedTasks.has(task.id.toString())}
                            onCheckedChange={() => handleToggleComplete(task.id.toString())}
                            className="border-gray-300 text-primary focus:ring-primary"
                          />
                          <div
                            className={`flex flex-col ${
                              completedTasks.has(task.id.toString())
                                ? "line-through text-gray-500"
                                : ""
                            }`}>
                            <span className="font-medium text-sm">{task.name}</span>
                            <span className="text-xs">{task.time}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <ScheduleFormDialog
                            title="Edit Schedule"
                            method="edit"
                            day={task.day}
                            defaultValue={task}
                            trigger={
                              <Button size="icon" variant="default" className="border">
                                <Pencil className="h-4 w-4" />
                              </Button>
                            }
                            onSuccess={fetchSchedules}
                          />
                          <AlertDialogDelete
                            trigger={
                              <Button size="icon" variant="destructive">
                                <Trash className="h-4 w-4" />
                              </Button>
                            }
                            apiUrl="/api/schedules"
                            itemId={task.id}
                            onSuccess={fetchSchedules}
                            title="Delete Schedule"
                            description={`Are you sure you want to delete "${task.name}"? This action cannot be undone.`}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
              <CardFooter className="flex justify-end">
                <ScheduleFormDialog
                  title="Create Task"
                  method="create"
                  day={day.toUpperCase()}
                  trigger={
                    <Button size="sm">
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Task
                    </Button>
                  }
                  onSuccess={fetchSchedules}
                />
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
