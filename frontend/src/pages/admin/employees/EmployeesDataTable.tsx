import type { EmployeesDataTableProps } from '../../../types/types';
import './EmployeesDataTable.scss';

export function EmployeesDataTable({ targetEmployees }: EmployeesDataTableProps) {
  return (
    <section>
      <header className="search-employee-container">
        <div className="search-emplyee-input-container">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" />
          </svg>
          <input autoComplete="off" type="text" name="search_employee" id="search-employee-input" placeholder="Search by name, email, department..." />
        </div>
        <div className="filters-container">
          <select name="departments" required id="departments-menu">
            <option value="all_departments">All Departments</option>
            <option value="MR">MR</option>
            <option value="IOC">IOC</option>
            <option value="CC">CC</option>
            <option value="CUS">CUS</option>
            <option value="PR">PR</option>
            <option value="BLL">BLL</option>
          </select>
          <select name="status" required id="statuses-menu">
            <option value="all_statuses">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="on_leave">On Leave</option>
          </select>
          <button type="button" id="add-employee-btn">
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
            <h3>Employees &#40;{targetEmployees}&#41;</h3>
          </div>
          <div>
            <select name="page_items_counts" id="page-items-counts">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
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
            <tr>
              <td>
                <img src="/user_default.jfif" alt="user icon" />
                <span>Abraham Adam</span>
              </td>
              <td>abrahamadam@nationwidemedical.com</td>
              <td>Clinical Care</td>
              <td>Active</td>
              <td>July 15, 2026</td>
              <td>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                  <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                </svg>
              </td>
            </tr>
            <tr>
              <td>
                <img src="/user_default.jfif" alt="user icon" />
                <span>Abraham Adam</span>
              </td>
              <td>abrahamadam@nationwidemedical.com</td>
              <td>Clinical Care</td>
              <td>Active</td>
              <td>July 15, 2026</td>
              <td>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                  <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                </svg>
              </td>
            </tr>
            <tr>
              <td>
                <img src="/user_default.jfif" alt="user icon" />
                <span>Abraham Adam</span>
              </td>
              <td>abrahamadam@nationwidemedical.com</td>
              <td>Clinical Care</td>
              <td>Active</td>
              <td>July 15, 2026</td>
              <td>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                  <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                </svg>
              </td>
            </tr>
            <tr>
              <td>
                <img src="/user_default.jfif" alt="user icon" />
                <span>Abraham Adam</span>
              </td>
              <td>abrahamadam@nationwidemedical.com</td>
              <td>Clinical Care</td>
              <td>Active</td>
              <td>July 15, 2026</td>
              <td>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                  <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                </svg>
              </td>
            </tr>
            <tr>
              <td>
                <img src="/user_default.jfif" alt="user icon" />
                <span>Abraham Adam</span>
              </td>
              <td>abrahamadam@nationwidemedical.com</td>
              <td>Clinical Care</td>
              <td>Active</td>
              <td>July 15, 2026</td>
              <td>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                  <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                </svg>
              </td>
            </tr>
            <tr>
              <td>
                <img src="/user_default.jfif" alt="user icon" />
                <span>Abraham Adam</span>
              </td>
              <td>abrahamadam@nationwidemedical.com</td>
              <td>Clinical Care</td>
              <td>Active</td>
              <td>July 15, 2026</td>
              <td>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                  <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                </svg>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={6}>
                <div>
                  <p>
                    Showing 1&#8211;10 of {targetEmployees} employees
                  </p>
                  <div className="pages-navigation-container">
                    <button className="page-left">&#60;</button>
                    <div className="pages">
                      <button className="page" data-isselected="true">1</button>
                    </div>
                    <button className="page-right">&#62;</button>
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </section>
    </section>
  );
}