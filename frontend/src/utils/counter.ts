import type React from "react";
import type { totalEmployeesResponse } from "../types/types";
import { api } from "../api/api";

export function counter(
  target: number,
  element: React.RefObject<HTMLElement | null>,
  startTime: number,
) {
  const currentTime = performance.now();
  const duration = target > 100 ? 2000 : 1000;
  const elapsedTime = currentTime - startTime;
  const progress = Math.min(elapsedTime / duration, 1);

  const currentCount = Math.floor(progress * target);

  if (element.current) {
    element.current.innerText = String(currentCount);
  }

  if (progress < 1) {
    requestAnimationFrame(() => counter(target, element, startTime));
  }
}

export async function fetchEmployees(
  setIsLoading: (value: React.SetStateAction<boolean>) => void,
  setTargetEmployees: (value: React.SetStateAction<number>) => void, 
) {
  setIsLoading(true);
  const response = await api.get<totalEmployeesResponse>("/api/allEmployees");
  setTargetEmployees(response.data.totalEmployees);
  setIsLoading(false);
};
