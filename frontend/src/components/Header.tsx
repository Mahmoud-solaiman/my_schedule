import { useEffect, useRef, useState } from 'react';
import './Header.scss';
import type { EmployeeResponse, Employee } from '../types/types';
import { api } from '../api/api';
import { Link } from 'react-router-dom';
import { Spinner } from './loaders/Spinner';

export function Header() {
  const employeeLocator = useRef<HTMLInputElement>(null);
  const [ employees, setEmployees ] = useState<Employee[]>([]);
  const [ timeoutId, setTimeoutId ] = useState<number>();
  const [ isSearchResult, setIsSearchResult ] = useState<boolean>(false);
  const [ isSearching, setIsSearching ] = useState<boolean>(false);

  useEffect(() => {
    const focusEmployeeLocator = () => {
      employeeLocator.current?.focus();
    }

    document.body.addEventListener('keyup', e => { 
      if (e.key === '/') focusEmployeeLocator();
    });

    return () => document.body.removeEventListener('keyup', focusEmployeeLocator);
  }, []);
  return (
    <header className="header">
      <div className="employee-locator-container">
        <input 
          ref={employeeLocator} 
          type="text" 
          placeholder="Search for an employee..." 
          name="employee-locator" 
          id="employee-locator"
          autoComplete="off"
          onChange={async (e) => {
            const name = e.currentTarget.value;

            if (!name.trim()) {
              setIsSearchResult(false);
              return;
            }

            setIsSearchResult(true);
            setIsSearching(true);

            clearTimeout(timeoutId);

            if (name.trim()) {
              setTimeoutId(setTimeout(async () => {
                try {
                  const employeesResponse = await api.get<EmployeeResponse>('/api/user', {
                    params: {
                      name
                    }
                  }); 
                  
                  setEmployees(employeesResponse.data.users);
                  setIsSearching(false);

                } catch (_error) {
                  setIsSearchResult(false);
                }
              }, 300));
            }

          }} 
        />
        {
          isSearchResult &&
          <div className="employees-search-result-container">

            {
              isSearching && <Spinner className="employee-loader" />
            }

            {
              !isSearching &&
              
                employees.map(employee => {
                  return (
                    <Link key={employee._id} className="employee" to={`/employees/${employee._id}`}>
                      <span className="employee-name">{employee.username}</span>
                      <span data-role={employee.role} className="employee-role">{employee.role}</span>
                    </Link>
                  );
                })
            }
          </div>
        }
      </div>
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" >
          <path d="M320 64C302.3 64 288 78.3 288 96L288 99.2C215 114 160 178.6 160 256L160 277.7C160 325.8 143.6 372.5 113.6 410.1L103.8 422.3C98.7 428.6 96 436.4 96 444.5C96 464.1 111.9 480 131.5 480L508.4 480C528 480 543.9 464.1 543.9 444.5C543.9 436.4 541.2 428.6 536.1 422.3L526.3 410.1C496.4 372.5 480 325.8 480 277.7L480 256C480 178.6 425 114 352 99.2L352 96C352 78.3 337.7 64 320 64zM258 528C265.1 555.6 290.2 576 320 576C349.8 576 374.9 555.6 382 528L258 528z" />
        </svg>
      </div>
      <div>
        <img src="/user_default.jfif" alt="user icon" />
      </div>
    </header>
  );
}