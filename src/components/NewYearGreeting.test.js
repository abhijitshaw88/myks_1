import {render,screen,act,cleanup} from '@testing-library/react';
import NewYearGreeting from './NewYearGreeting';
import { GREETING_START, GREETING_END } from '../config/newYearGreeting';
beforeEach(()=>{jest.useFakeTimers();sessionStorage.clear();});
afterEach(()=>{cleanup();jest.useRealTimers();});
test('nothing before or after the IST window',()=>{jest.setSystemTime(GREETING_START-1);let m=render(<NewYearGreeting/>);expect(screen.queryByTestId('new-year-greeting')).toBeNull();m.unmount();jest.setSystemTime(GREETING_END);render(<NewYearGreeting/>);expect(screen.queryByTestId('new-year-greeting')).toBeNull();});
test('shows for 2.5 seconds, then does not repeat in session',()=>{jest.setSystemTime(GREETING_START+1000);const m=render(<NewYearGreeting/>);expect(screen.getByRole('status',{name:'Happy New Year 2027'})).toBeInTheDocument();act(()=>jest.advanceTimersByTime(2499));expect(screen.getByTestId('new-year-greeting')).toBeInTheDocument();act(()=>jest.advanceTimersByTime(1));expect(screen.queryByTestId('new-year-greeting')).toBeNull();m.unmount();render(<NewYearGreeting/>);expect(screen.queryByTestId('new-year-greeting')).toBeNull();});
test('expires at midnight even if visit is less than 2.5 seconds before cutoff',()=>{jest.setSystemTime(GREETING_END-500);render(<NewYearGreeting/>);expect(screen.getByTestId('new-year-greeting')).toBeInTheDocument();act(()=>jest.advanceTimersByTime(500));expect(screen.queryByTestId('new-year-greeting')).toBeNull();});
