import { useEffect, useRef, useState } from 'react';
import './Employees.scss';
import { counter } from '../../../utils/counter';
import { EmployeesDataTable } from './EmployeesDataTable';
import axios from 'axios';
import { api } from '../../../api/api';
import type { totalEmployeesResponse } from '../../../types/types';

export function Employees() {
  const employees = useRef<HTMLDivElement>(null);
  const activeEmployees = useRef<HTMLDivElement>(null);
  const onLeave = useRef<HTMLDivElement>(null);
  const [ isLoading, setIsLoading ] = useState<boolean>(false);
  const [ targetEmployees, setTargetEmployees ] = useState<number>(0);
  const [ activeEmployeesCount, setActiveEmployeesCount ] = useState<number>(0);
  const [ employeesOnleave, setEmployeesOnleave ] = useState<number>(0);

  useEffect(() => {
    if (isLoading) return;
    const startTime = performance.now();
    requestAnimationFrame(() => counter(targetEmployees, employees, startTime));
    requestAnimationFrame(() => counter(activeEmployeesCount, activeEmployees, startTime));
    requestAnimationFrame(() => counter(employeesOnleave, onLeave, startTime));
  }, [isLoading, targetEmployees, activeEmployeesCount, employeesOnleave]);

  useEffect(() => {
    const fetchEmployees = async () => {
      setIsLoading(true);
      const response = await api.get<totalEmployeesResponse>("/api/allEmployees");
      setTargetEmployees(response.data.employees.length);
      setActiveEmployeesCount(response.data.employees.filter(employee => employee.status === 'active').length);
      setEmployeesOnleave(response.data.employees.filter(employee => employee.status === 'onleave').length);
      setIsLoading(false);
    }

    try {
      fetchEmployees();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data.message || 'Something went wrong. Please, try again later.';
        console.log(message);
      }
    }

  }, []);

  return (
    <section className="admin-employees-container">
      <div className="admin-employees-intro">
        <div>
          <svg className="employees-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M96 192C96 130.1 146.1 80 208 80C269.9 80 320 130.1 320 192C320 253.9 269.9 304 208 304C146.1 304 96 253.9 96 192zM32 528C32 430.8 110.8 352 208 352C305.2 352 384 430.8 384 528L384 534C384 557.2 365.2 576 342 576L74 576C50.8 576 32 557.2 32 534L32 528zM464 128C517 128 560 171 560 224C560 277 517 320 464 320C411 320 368 277 368 224C368 171 411 128 464 128zM464 368C543.5 368 608 432.5 608 512L608 534.4C608 557.4 589.4 576 566.4 576L421.6 576C428.2 563.5 432 549.2 432 534L432 528C432 476.5 414.6 429.1 385.5 391.3C408.1 376.6 435.1 368 464 368z" />
          </svg>
        </div>
        <div>
          <h2>Employees</h2>
          <p>Manage your team members and their information</p>
        </div>
      </div>
      <div className="admin-employees-stats">
        <div className="admin-total-employees">
          <div className="admin-metric-heading">
            <svg className="employees-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M96 192C96 130.1 146.1 80 208 80C269.9 80 320 130.1 320 192C320 253.9 269.9 304 208 304C146.1 304 96 253.9 96 192zM32 528C32 430.8 110.8 352 208 352C305.2 352 384 430.8 384 528L384 534C384 557.2 365.2 576 342 576L74 576C50.8 576 32 557.2 32 534L32 528zM464 128C517 128 560 171 560 224C560 277 517 320 464 320C411 320 368 277 368 224C368 171 411 128 464 128zM464 368C543.5 368 608 432.5 608 512L608 534.4C608 557.4 589.4 576 566.4 576L421.6 576C428.2 563.5 432 549.2 432 534L432 528C432 476.5 414.6 429.1 385.5 391.3C408.1 376.6 435.1 368 464 368z" />
            </svg>
            <h3>Total Employees</h3>
          </div>
          <div ref={employees}>0</div>
        </div>
        <div className="admin-active-employees">
          <div className="admin-metric-heading">
            <svg className="help-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM288 224C288 206.3 302.3 192 320 192C337.7 192 352 206.3 352 224C352 241.7 337.7 256 320 256C302.3 256 288 241.7 288 224zM280 288L328 288C341.3 288 352 298.7 352 312L352 400L360 400C373.3 400 384 410.7 384 424C384 437.3 373.3 448 360 448L280 448C266.7 448 256 437.3 256 424C256 410.7 266.7 400 280 400L304 400L304 336L280 336C266.7 336 256 325.3 256 312C256 298.7 266.7 288 280 288z" />
            </svg>
            <h3>Active Employees</h3>
          </div>
          <div ref={activeEmployees}>0</div>
        </div>
        <div className="admin-on-leave">
          <div className="admin-metric-heading">
            <svg className="calendar-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M224 64C206.3 64 192 78.3 192 96L192 128L160 128C124.7 128 96 156.7 96 192L96 240L544 240L544 192C544 156.7 515.3 128 480 128L448 128L448 96C448 78.3 433.7 64 416 64C398.3 64 384 78.3 384 96L384 128L256 128L256 96C256 78.3 241.7 64 224 64zM96 288L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 288L96 288z" />
            </svg>
            <h3>On Leave</h3>
          </div>
          <div ref={onLeave}>0</div>
        </div>
      </div>
      <EmployeesDataTable />
    </section>
  );
}