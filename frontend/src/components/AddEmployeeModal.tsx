import { useEffect, useRef, useState } from 'react';
import './AddEmployeeModal.scss';
import type { CreatedUserResponse } from '../types/types';
import axios from 'axios';
import { api } from '../api/api';
import { useMessage } from '../hooks/MessageHook';
import { validate } from 'email-validator';
import { useModal } from '../hooks/ModalHook';

export function AddEmployeeModal() {
  const modalRef = useRef<HTMLElement>(null);
  const [ isRandomPassword, setIsRandomPassword ] = useState(false);
  const [ username, setUsername ] = useState('');
  const [ email, setEmail ] = useState('');
  const [ password, setPassword ] = useState('');
  const [ role, setRole ] = useState('');
  const [ account, setAccount ] = useState('');
  const [ department, setDepartment ] = useState('');
  const [ title, setTitle ] = useState('');
  const [ status, setStatus ] = useState('');
  const [ joinDate, setJoinDate ] = useState('');
  const { setMessageData } = useMessage();
  const { setIsModal } = useModal();

  useEffect(() => {
    const closeModal = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (
        target && 
        modalRef.current && 
        !modalRef.current.contains(target)
      ) {
        setIsModal(false);
      }
    }

    document.addEventListener('pointerup', closeModal);

    return () => document.removeEventListener('pointerup', closeModal);
  }, []);

  const createNewEmployee = async () => {
    const isValidEmail = validate(email);

    if (
      !username ||
      !email ||
      !(password || isRandomPassword) ||
      !account ||
      !department ||
      !joinDate 
    ) {
      console.log(!(password || isRandomPassword));
      setMessageData(() => ({ message: 'Please, fill all the required fields.', isError: true, isMessage: true }));
      return;
    }

    if (!isRandomPassword && (password.length < 8)) {
      setMessageData(() => ({ message: 'Your password must be at least 8 characters long.', isError: true, isMessage: true }));
      return;
    }

    if (!isValidEmail) {
      setMessageData(() => ({ message: 'Not a valid email. Please, check the email entered and try again.', isError: true, isMessage: true }));
      return;
    }

    try {
      const res = await api.post<CreatedUserResponse>('/api/user', {
        username,
        email,
        password: isRandomPassword ? undefined : password,
        isRandomPassword: isRandomPassword ? isRandomPassword : undefined,
        role,
        account,
        department,
        title,
        status,
        joinDate
      });

      setMessageData(() => ({ message: res.data.msg, isError: false, isMessage: true }));
      setIsModal(false);
      
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.msg || 'Something went wrong. Please, try again momentarily.';
        setMessageData(() => ({ message: message, isError: true, isMessage: true }));
      }
    }
  }
  return (
    <section className="modal-overlay">
      <section ref={modalRef} className="add-employee-modal-container">
        <header className="employee-modal-header">
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M285.7 368C384.2 368 464 447.8 464 546.3C464 562.7 450.7 576 434.3 576L77.7 576C61.3 576 48 562.7 48 546.3C48 447.8 127.8 368 226.3 368L285.7 368zM528 144C541.3 144 552 154.7 552 168L552 216L600 216C613.3 216 624 226.7 624 240C624 253.3 613.3 264 600 264L552 264L552 312C552 325.3 541.3 336 528 336C514.7 336 504 325.3 504 312L504 264L456 264C442.7 264 432 253.3 432 240C432 226.7 442.7 216 456 216L504 216L504 168C504 154.7 514.7 144 528 144zM256 312C189.7 312 136 258.3 136 192C136 125.7 189.7 72 256 72C322.3 72 376 125.7 376 192C376 258.3 322.3 312 256 312z"/>
              </svg>
            </div>
            <div className="header-title">
              <h2>Add New Employee</h2>
              <p>fill in the required information to add a new team member</p>
            </div>
          </div>
          <div className="close-modal-container">
            <svg onClick={() => setIsModal(false)} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M504.6 148.5C515.9 134.9 514.1 114.7 500.5 103.4C486.9 92.1 466.7 93.9 455.4 107.5L320 270L184.6 107.5C173.3 93.9 153.1 92.1 139.5 103.4C125.9 114.7 124.1 134.9 135.4 148.5L278.3 320L135.4 491.5C124.1 505.1 125.9 525.3 139.5 536.6C153.1 547.9 173.3 546.1 184.6 532.5L320 370L455.4 532.5C466.7 546.1 486.9 547.9 500.5 536.6C514.1 525.3 515.9 505.1 504.6 491.5L361.7 320L504.6 148.5z"/>
            </svg>
          </div>
        </header>

        <form className="employee-info-container">
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z"/>
              </svg>
              <label data-required="true" htmlFor="username">Username</label>
            </div>
            <input type="text" id="username" placeholder="e.g. Abraham Adam" onChange={e => setUsername(e.currentTarget.value.trim().toLowerCase())} />
          </div>
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"/>
              </svg>
              <label data-required="true" htmlFor="email">Email</label>
            </div>
            <input type="text" id="email" placeholder="abraham@nationwide.com" onChange={e => setEmail(e.currentTarget.value.trim().toLowerCase())} />
          </div>
          <div data-random-password={isRandomPassword}>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M256 160L256 224L384 224L384 160C384 124.7 355.3 96 320 96C284.7 96 256 124.7 256 160zM192 224L192 160C192 89.3 249.3 32 320 32C390.7 32 448 89.3 448 160L448 224C483.3 224 512 252.7 512 288L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 288C128 252.7 156.7 224 192 224z"/>
              </svg>
              <label data-required={!isRandomPassword} htmlFor="password">Password</label>
            </div>
            <input disabled={isRandomPassword} type="password" id="password" placeholder="Enter your custom password..." onChange={e => setPassword(e.currentTarget.value.trim().toLowerCase())} />
          </div>
          <div>
            <div>
              <input type="checkbox" id="password-checkbox" onChange={e => setIsRandomPassword(e.currentTarget.checked)} />
            </div>
            <div>
              <label htmlFor="password-checkbox">Generate Random Password</label>
              <p>A secure random password will be generated</p>
            </div>
          </div>
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg"     viewBox="0 0 640 640">
                <path d="M320 312C253.7 312 200 258.3 200 192C200 125.7 253.7 72 320 72C386.3 72 440 125.7 440 192C440 258.3 386.3 312 320 312zM289.5 368L350.5 368C360.2 368 368 375.8 368 385.5C368 389.7 366.5 393.7 363.8 396.9L336.4 428.9L367.4 544L368 544L402.6 405.5C404.8 396.8 413.7 391.5 422.1 394.7C484 418.3 528 478.3 528 548.5C528 563.6 515.7 575.9 500.6 575.9L139.4 576C124.3 576 112 563.7 112 548.6C112 478.4 156 418.4 217.9 394.8C226.3 391.6 235.2 396.9 237.4 405.6L272 544.1L272.6 544.1L303.6 429L276.2 397C273.5 393.8 272 389.8 272 385.6C272 375.9 279.8 368.1 289.5 368.1z"/>
              </svg>
              <label htmlFor="role">Role</label>
            </div>
            <select name="role" id="role" onChange={e => setRole(e.currentTarget.value.toLowerCase())} >
              <option defaultValue={"Select role..."} hidden value="Select role...">Select role...</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M264 112L376 112C380.4 112 384 115.6 384 120L384 160L256 160L256 120C256 115.6 259.6 112 264 112zM208 120L208 160L128 160C92.7 160 64 188.7 64 224L64 320L576 320L576 224C576 188.7 547.3 160 512 160L432 160L432 120C432 89.1 406.9 64 376 64L264 64C233.1 64 208 89.1 208 120zM576 368L384 368L384 384C384 401.7 369.7 416 352 416L288 416C270.3 416 256 401.7 256 384L256 368L64 368L64 480C64 515.3 92.7 544 128 544L512 544C547.3 544 576 515.3 576 480L576 368z"/>
              </svg>
              <label data-required="true" htmlFor="account">Account</label>
            </div>
            <select name="account" id="account" onChange={e => setAccount(e.currentTarget.value.toLowerCase())} >
              <option selected hidden value="Select account...">Select account...</option>
              <option value="nationwide">Nationwide</option>
            </select>
          </div>
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M192 112C183.2 112 176 119.2 176 128L176 512C176 520.8 183.2 528 192 528L272 528L272 448C272 430.3 286.3 416 304 416L336 416C353.7 416 368 430.3 368 448L368 528L448 528C456.8 528 464 520.8 464 512L464 128C464 119.2 456.8 112 448 112L192 112zM128 128C128 92.7 156.7 64 192 64L448 64C483.3 64 512 92.7 512 128L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM224 176C224 167.2 231.2 160 240 160L272 160C280.8 160 288 167.2 288 176L288 208C288 216.8 280.8 224 272 224L240 224C231.2 224 224 216.8 224 208L224 176zM368 160L400 160C408.8 160 416 167.2 416 176L416 208C416 216.8 408.8 224 400 224L368 224C359.2 224 352 216.8 352 208L352 176C352 167.2 359.2 160 368 160zM224 304C224 295.2 231.2 288 240 288L272 288C280.8 288 288 295.2 288 304L288 336C288 344.8 280.8 352 272 352L240 352C231.2 352 224 344.8 224 336L224 304zM368 288L400 288C408.8 288 416 295.2 416 304L416 336C416 344.8 408.8 352 400 352L368 352C359.2 352 352 344.8 352 336L352 304C352 295.2 359.2 288 368 288z" />
              </svg>
              <label data-required="true" htmlFor="department">Department</label>
            </div>
            <select name="department" id="department" onChange={e => setDepartment(e.currentTarget.value.toLowerCase())} >
              <option selected hidden value="Select department..." >Select department...</option>
              <option value="MR">MR</option>
              <option value="IOC">IOC</option>
              <option value="CC">CC</option>
              <option value="CUS">CUS</option>
              <option value="PR">PR</option>
              <option value="BLL">BLL</option>
              <option value="RTM">RTM</option>
            </select>
          </div>
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M96.5 160L96.5 309.5C96.5 326.5 103.2 342.8 115.2 354.8L307.2 546.8C332.2 571.8 372.7 571.8 397.7 546.8L547.2 397.3C572.2 372.3 572.2 331.8 547.2 306.8L355.2 114.8C343.2 102.7 327 96 310 96L160.5 96C125.2 96 96.5 124.7 96.5 160zM208.5 176C226.2 176 240.5 190.3 240.5 208C240.5 225.7 226.2 240 208.5 240C190.8 240 176.5 225.7 176.5 208C176.5 190.3 190.8 176 208.5 176z"/>
              </svg>
              <label htmlFor="title">Title</label>
            </div>
            <select name="title" id="title" onChange={e => setTitle(e.currentTarget.value.toLowerCase())}>
              <option selected hidden value="Select title...">Select title...</option>
              <option value="agent">Agent</option>
              <option value="team leader">Team Leader</option>
              <option value="OPS manager">Ops Manager</option>
              <option value="site manager">Site Manager</option>
              <option value="rtm">RTM</option>
              <option value="trainer">Trainer</option>
              <option value="quality">Quality</option>
            </select>
          </div>
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M128 160C128 142.3 142.3 128 160 128L320 128C337.7 128 352 142.3 352 160L352 448L448 448L448 320C448 302.3 462.3 288 480 288L544 288C561.7 288 576 302.3 576 320C576 337.7 561.7 352 544 352L512 352L512 480C512 497.7 497.7 512 480 512L320 512C302.3 512 288 497.7 288 480L288 192L192 192L192 320C192 337.7 177.7 352 160 352L96 352C78.3 352 64 337.7 64 320C64 302.3 78.3 288 96 288L128 288L128 160z"/>
              </svg>
              <label htmlFor="status">Status</label>
            </div>
            <select name="status" id="status"  onChange={e => setStatus(e.currentTarget.value)}>
              <option selected hidden value="Select status...">Select status...</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="onleave">On Leave</option>
            </select>
          </div>
          <div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M224 64C206.3 64 192 78.3 192 96L192 128L160 128C124.7 128 96 156.7 96 192L96 240L544 240L544 192C544 156.7 515.3 128 480 128L448 128L448 96C448 78.3 433.7 64 416 64C398.3 64 384 78.3 384 96L384 128L256 128L256 96C256 78.3 241.7 64 224 64zM96 288L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 288L96 288z" />
              </svg>
              <label data-required="true" htmlFor="joinDate">Join Date</label>
            </div>
            <input onClick={e => e.currentTarget.showPicker()} type="date" id="joinDate" placeholder="Pick a date..."  onChange={e => setJoinDate(e.currentTarget.value.trim().toLowerCase())} />
          </div>
        </form>

        <footer className="add-modal-footer">
          <button onClick={() => setIsModal(false)} className="cancel-btn" type="button">Cancel</button>
          <button className="add-employee-btn" onClick={createNewEmployee}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M285.7 368C384.2 368 464 447.8 464 546.3C464 562.7 450.7 576 434.3 576L77.7 576C61.3 576 48 562.7 48 546.3C48 447.8 127.8 368 226.3 368L285.7 368zM528 144C541.3 144 552 154.7 552 168L552 216L600 216C613.3 216 624 226.7 624 240C624 253.3 613.3 264 600 264L552 264L552 312C552 325.3 541.3 336 528 336C514.7 336 504 325.3 504 312L504 264L456 264C442.7 264 432 253.3 432 240C432 226.7 442.7 216 456 216L504 216L504 168C504 154.7 514.7 144 528 144zM256 312C189.7 312 136 258.3 136 192C136 125.7 189.7 72 256 72C322.3 72 376 125.7 376 192C376 258.3 322.3 312 256 312z"/>
            </svg>
            <span>Add Employee</span>
          </button>
        </footer>
      </section>
    </section>
  );
}