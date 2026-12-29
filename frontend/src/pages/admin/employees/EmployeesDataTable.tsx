import { Activity, useEffect, useRef, useState } from 'react';
import type { totalEmployeesResponse, User } from '../../../types/types';
import { formatDate } from '../../../utils/formatting';
import './EmployeesDataTable.scss';
import { api } from '../../../api/api';
import axios from 'axios';
import { Spinner } from '../../../components/loaders/Spinner';
import { AddEmployeeModal } from '../../../components/AddEmployeeModal';
import { useModal } from '../../../hooks/ModalHook';

export function EmployeesDataTable() {
  const [ employees, setEmployees ] = useState<User[]>([]);
  const [ totalEmployees, setTotalEmployees ] = useState<number>(0);
  const [ isLoading, setIsLoading ] = useState<boolean>(false);
  const [ status, setStatus ] = useState<string>('');
  const [ department, setDepartment ] = useState<string>('');
  const [ username, setUsername ] = useState<string>('');
  const [ email, setEmail ] = useState<string>('');
  const [ itemsPerPage, setItemsPerPage ] = useState(3);
  const [ timeoutId, setTimeoutId ] = useState<number>(0);
  const usernameSearchField = useRef<HTMLInputElement>(null);
  const [ pages, setPages ] = useState(0);
  const [ activePage, setActivePage ] = useState(0);
  const [ page, setPage ] = useState(1);
  const { isModal, setIsModal } = useModal();
  const startItem = ((page - 1) * itemsPerPage) + 1;
  const endItem = (startItem - 1) + employees.length;
  const [ isSlash, setIsSlash ] = useState(false);

  const fetchEmployees = async () => {
    try {
      const employeesResponse = await api.get<totalEmployeesResponse>('/api/allEmployees', {
        params: {
          status: (!status.length || status === 'allstatuses') ? undefined : status,
          department: (!department.length || department === 'alldepartments') ? undefined : department,
          username: username.trim().length ? username : undefined,
          email: email.trim().length ? email : undefined,
          itemsPerPage,
          page
        }
      });

      setEmployees(employeesResponse.data.employees);
      setTotalEmployees(employeesResponse.data.totalEmployees);
      setPages(employeesResponse.data.pages);
      setIsLoading(false);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setEmployees([]);
        setTotalEmployees(0);
        setIsLoading(false);
      }
    }
  } 

  useEffect(() => {
    setIsLoading(true);
    clearTimeout(timeoutId);
    setTimeoutId(setTimeout(() => {
      fetchEmployees();
    }, 300));
  }, [status, department, username, email, itemsPerPage, page]);

  useEffect(() => {
    const focusSearchField = (e: KeyboardEvent) => {
      if (e.key === '/' && e.ctrlKey) {
        usernameSearchField.current?.focus();
      }
    }

    document.addEventListener('keyup', focusSearchField);
    return () => document.removeEventListener('keyup', focusSearchField);
  }, []);

  return (
    <section>
      <header className="search-employee-container">
        <div className="search-emplyee-input-container">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" />
          </svg>
          <input 
            ref={usernameSearchField}
            autoComplete="one-time-code" 
            type="text" 
            name="search_employee" 
            id="search-employee-input" 
            placeholder="Search by name or email" 
            onChange={e => {
              const value = e.currentTarget.value.trim();

              if (value.length === 1) {
                setPage(1);
                setActivePage(0);
              }

              value.includes(' ') ? setUsername(value) : setEmail(value);
            }}
            onKeyUp={e => {
              if (e.key === '/') {
                setIsSlash(true);
                setTimeout(() => {
                  setIsSlash(false);
                }, 50);
              }
            }}
            onBlur={e => {
              const targetField = e.relatedTarget;
              if (targetField?.nodeName === 'INPUT' && isSlash) {
                e.currentTarget.focus();
              }
            }}
          />
        </div>
        <div className="filters-container">
          <select name="departments" required id="departments-menu"
            onChange={e => {
              const value = e.currentTarget.value;
              setDepartment(value);
            }}
          >
            <option value="alldepartments">All Departments</option>
            <option value="MR">MR</option>
            <option value="IOC">IOC</option>
            <option value="CC">CC</option>
            <option value="CUS">CUS</option>
            <option value="PR">PR</option>
            <option value="BLL">BLL</option>
            <option value="RTM">RTM</option>
          </select>
          <select name="status" required id="statuses-menu"
            onChange={e => {
              const value = e.currentTarget.value;
              setStatus(value);
            }}
          >
            <option value="allstatuses">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="onleave">On Leave</option>
          </select>
          <button type="button" id="add-employee-btn" onClick={() => setIsModal(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
            </svg>
            Add Employee
          </button>
        </div>
      </header>
      <section className="employees-data-container">
        <header>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M96 192C96 130.1 146.1 80 208 80C269.9 80 320 130.1 320 192C320 253.9 269.9 304 208 304C146.1 304 96 253.9 96 192zM32 528C32 430.8 110.8 352 208 352C305.2 352 384 430.8 384 528L384 534C384 557.2 365.2 576 342 576L74 576C50.8 576 32 557.2 32 534L32 528zM464 128C517 128 560 171 560 224C560 277 517 320 464 320C411 320 368 277 368 224C368 171 411 128 464 128zM464 368C543.5 368 608 432.5 608 512L608 534.4C608 557.4 589.4 576 566.4 576L421.6 576C428.2 563.5 432 549.2 432 534L432 528C432 476.5 414.6 429.1 385.5 391.3C408.1 376.6 435.1 368 464 368z" />
            </svg>
            <h3>Employees &#40;{totalEmployees}&#41;</h3>
          </div>
          <div>
            <select 
              name="page_items_counts" 
              id="page-items-counts" 
              onChange={e => { 
                setItemsPerPage(Number(e.currentTarget.value));
                setPage(1);
                setActivePage(0);
              }}>
              <option value="3">3</option>
              <option value="6">6</option>
              <option value="9">9</option>
            </select>
          </div>
        </header>
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Email</th>
              <th>Department</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              isLoading
              ? <tr>
                  <td className="loading-cell" colSpan={6}><Spinner /></td>
                </tr>
              : 
                employees.length
                ? employees.map(employee => {
                    return (
                      <tr key={employee._id}>
                        <td>
                          <img src="/user_default.jfif" alt="user icon" />
                          <span>{employee.username}</span>
                        </td>
                        <td>{employee.email}</td>
                        <td>{employee.department}</td>
                        <td>
                          <span data-status={employee.status} className="employee-status">{employee.status}</span>
                        </td>
                        <td>{ formatDate(employee.joinDate || employee.createdAt) }</td>
                        <td>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                            <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                          </svg>
                        </td>
                      </tr>
                    );
                  })
                : <tr>
                    <td className="no-employees" colSpan={6}>¡no employees found!</td>
                  </tr>
            }
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={6}>
                <div>
                  <p>
                    Showing { employees.length ? startItem : 0 } &#8211; { employees.length ? endItem : 0 } of { totalEmployees } employees
                  </p>
                  <div className="pages-navigation-container">
                    <button 
                      className="page-left"
                      onClick={() => {
                        setPage(page === 1 ? 1 : page - 1);
                        setActivePage(activePage === 0 ? 0 : activePage -1);
                      }}
                    >&#60;</button>
                    <div className="pages">
                      {
                        pages > 5
                        ? Array.from({ length: 5 }).map((_value, index) => {
                            return (
                              <button 
                                key={index} 
                                className="page" 
                                onClick={() => {
                                  setActivePage(index);
                                  setPage(index + 1);
                                }} 
                                data-isselected={ index === activePage ? 'true' : 'false' }
                              >{ index + 1 }</button>
                            );
                          })
                        : Array.from({ length: pages }).map((_value, index) => {
                            return (
                              <button 
                                key={index} 
                                className="page" 
                                onClick={() => { 
                                  setActivePage(index);
                                  setPage(index + 1);
                                }} 
                                data-isselected={ index === activePage ? 'true' : 'false' }
                              >{ index + 1 }</button>
                            );
                          })
                      }
                      {
                        pages > 5 ? <button className="ellipses-btn">...</button> : null
                      }
                    </div>
                    <button 
                      className="page-right" 
                      onClick={() => {
                        setPage(page === pages ? page : page + 1);
                        setActivePage(page === pages ? activePage : activePage + 1);
                      }}
                    >&#62;</button>
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </section>

      <Activity mode={ isModal ? 'visible' : 'hidden' } >
        <AddEmployeeModal />
      </Activity>
    </section>
  );
}