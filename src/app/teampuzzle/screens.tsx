import { BoardFilters, TaskTracker, CoreProductTasks } from "./Boards";
import { UploadFiles, ProSubscription } from "./Dialogs";
import { WeeklyCalendar, ProjectTimeline } from "./Calendars";

export const screens = [
  { id: 9274, group: "Team Puzzle", title: "Board filters", slug: "board-filters", View: BoardFilters },
  { id: 9932, group: "Team Puzzle", title: "Task tracker", slug: "task-tracker", View: TaskTracker },
  { id: 9600, group: "Team Puzzle", title: "Core product tasks", slug: "core-product-tasks", View: CoreProductTasks },
  { id: 10419, group: "Team Puzzle", title: "Upload files", slug: "upload-files", View: UploadFiles },
  { id: 10795, group: "Team Puzzle", title: "Pro subscription", slug: "pro-subscription", View: ProSubscription },
  { id: 11367, group: "Team Puzzle", title: "Weekly calendar", slug: "weekly-calendar", View: WeeklyCalendar },
  { id: 11853, group: "Team Puzzle", title: "Project timeline", slug: "project-timeline", View: ProjectTimeline },
];