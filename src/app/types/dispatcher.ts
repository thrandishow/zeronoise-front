export type LogEntry = {
  id: number;
  text: string;
  routeId: number;
  timestamp: Date;
  isError?: boolean;
};

export interface Route {
  id: number;
  team: string;
  status: "Ожидание" | "Принято" | "Отправлено";
}
