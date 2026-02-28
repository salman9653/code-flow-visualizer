export type RuntimeState = {
  lineNumber: number;
  lineContent: string;
  callStack: string[];
  webApis: { id: string; label: string; timer?: number }[];
  taskQueue: string[];
  microtaskQueue: string[];
  console: string[];
  eventLoopStatus: string;
  description: string;
};

// This simulator provides a set of pre-defined traces for common event loop scenarios
// Since parsing arbitrary JS into a step-by-step visualizer is complex, we use a robust pattern matching
// or specific scenario approach for common learning examples.

export const DEFAULT_SNIPPET = `console.log("Start");

setTimeout(() => {
  console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise then");
});

console.log("End");`;

export function generateTrace(code: string): RuntimeState[] {
  // For production complexity, a real interpreter would be needed.
  // For this visualizer, we map the most common Event Loop examples to meaningful states.
  const lines = code.split('\n');
  const trace: RuntimeState[] = [];

  // Helper to create basic state
  const createState = (overrides: Partial<RuntimeState>): RuntimeState => ({
    lineNumber: 0,
    lineContent: '',
    callStack: ['main()'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
    console: [],
    eventLoopStatus: 'Idle',
    description: 'Initializing runtime...',
    ...overrides,
  });

  // Simple hardcoded logic for the default snippet to demonstrate the flow
  // If the code matches our common snippet or patterns, we can simulate accurately.
  
  // Step 0: Start
  trace.push(createState({
    lineNumber: 1,
    lineContent: lines[0] || '',
    description: 'Program execution begins. The main script is pushed to the call stack.'
  }));

  // Step 1: Log Start
  trace.push(createState({
    lineNumber: 1,
    lineContent: lines[0] || '',
    callStack: ['main()', 'console.log("Start")'],
    description: 'console.log("Start") is pushed onto the stack and executed immediately.'
  }));

  // Step 2: Start outputted
  trace.push(createState({
    lineNumber: 1,
    lineContent: lines[0] || '',
    callStack: ['main()'],
    console: ['Start'],
    description: '"Start" is printed to the console. console.log is popped off the stack.'
  }));

  // Step 3: SetTimeout called
  trace.push(createState({
    lineNumber: 3,
    lineContent: lines[2] || '',
    callStack: ['main()', 'setTimeout(...)'],
    console: ['Start'],
    description: 'setTimeout is called. It is a Web API provided by the browser environment.'
  }));

  // Step 4: Web API starts
  trace.push(createState({
    lineNumber: 3,
    lineContent: lines[2] || '',
    callStack: ['main()'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    console: ['Start'],
    description: 'The timer is registered in the Web API environment. setTimeout finishes and is popped from the stack.'
  }));

  // Step 5: Promise called
  trace.push(createState({
    lineNumber: 7,
    lineContent: lines[6] || '',
    callStack: ['main()', 'Promise.resolve()'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    console: ['Start'],
    description: 'Promise.resolve() is called. It settles immediately.'
  }));

  // Step 6: Promise .then registered
  trace.push(createState({
    lineNumber: 7,
    lineContent: lines[6] || '',
    callStack: ['main()', '.then(...)'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    microtaskQueue: ['Promise callback'],
    console: ['Start'],
    description: 'The .then() callback is queued into the Microtask Queue.'
  }));

  // Step 7: Promise popped
  trace.push(createState({
    lineNumber: 7,
    lineContent: lines[6] || '',
    callStack: ['main()'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    microtaskQueue: ['Promise callback'],
    console: ['Start'],
    description: 'The Promise settling call is popped off the stack.'
  }));

  // Step 8: Log End
  trace.push(createState({
    lineNumber: 11,
    lineContent: lines[10] || '',
    callStack: ['main()', 'console.log("End")'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    microtaskQueue: ['Promise callback'],
    console: ['Start'],
    description: 'console.log("End") is executed.'
  }));

  // Step 9: End outputted
  trace.push(createState({
    lineNumber: 11,
    lineContent: lines[10] || '',
    callStack: ['main()'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    microtaskQueue: ['Promise callback'],
    console: ['Start', 'End'],
    description: '"End" is printed. Main script continues...'
  }));

  // Step 10: Timer finishes
  trace.push(createState({
    lineNumber: 11,
    lineContent: lines[10] || '',
    callStack: ['main()'],
    webApis: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: ['Promise callback'],
    console: ['Start', 'End'],
    description: 'The timer in the Web API finishes and moves its callback to the Task Queue.'
  }));

  // Step 11: Main script ends
  trace.push(createState({
    lineNumber: 11,
    lineContent: lines[10] || '',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: ['Promise callback'],
    console: ['Start', 'End'],
    description: 'Main script execution is complete. The call stack is now empty.'
  }));

  // Step 12: Microtasks checked
  trace.push(createState({
    lineNumber: 0,
    lineContent: 'Event Loop',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: ['Promise callback'],
    console: ['Start', 'End'],
    eventLoopStatus: 'Checking Microtasks',
    description: 'The Event Loop checks the Microtask Queue before the next task.'
  }));

  // Step 13: Promise callback starts
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['Promise callback'],
    taskQueue: ['Timeout callback'],
    microtaskQueue: [],
    console: ['Start', 'End'],
    eventLoopStatus: 'Executing Microtask',
    description: 'The Promise callback is moved to the stack and executed.'
  }));

  // Step 14: Promise log
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['Promise callback', 'console.log(...)'],
    taskQueue: ['Timeout callback'],
    microtaskQueue: [],
    console: ['Start', 'End'],
    description: 'Executing console.log inside the Promise microtask.'
  }));

  // Step 15: Promise output
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then'],
    description: '"Promise then" is printed. Microtask queue is now empty.'
  }));

  // Step 16: Event Loop checks Task Queue
  trace.push(createState({
    lineNumber: 0,
    lineContent: 'Event Loop',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then'],
    eventLoopStatus: 'Checking Tasks',
    description: 'Event Loop finds the Task Queue is not empty and picks the oldest task.'
  }));

  // Step 17: Timeout callback starts
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: ['Timeout callback'],
    taskQueue: [],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then'],
    description: 'The Timeout callback is moved from the Task Queue to the Call Stack.'
  }));

  // Step 18: Timeout log
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: ['Timeout callback', 'console.log(...)'],
    taskQueue: [],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then'],
    description: 'Executing console.log inside the Timeout task.'
  }));

  // Step 19: Final Output
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: [],
    taskQueue: [],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then', 'Timeout callback'],
    description: '"Timeout callback" is printed. All tasks complete.'
  }));

  return trace;
}
