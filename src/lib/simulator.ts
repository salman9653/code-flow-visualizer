export type Language = 'javascript' | 'python' | 'java';

export type RuntimeState = {
  lineNumber: number;
  lineContent: string;
  callStack: string[];
  webApis: { id: string; label: string; timer?: number }[];
  taskQueue: string[];
  microtaskQueue: string[];
  console: string[];
  variables: Record<string, string>;
  eventLoopStatus: string;
  description: string;
};

export const DEFAULT_SNIPPETS: Record<Language, string> = {
  javascript: `console.log("Start");

setTimeout(() => {
  console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise then");
});

console.log("End");`,
  python: `import asyncio

async function main():
    print("Start")
    
    # Simulate an async task
    await asyncio.sleep(0)
    print("Async Done")

    print("End")

asyncio.run(main())`,
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Start");
        doWork();
        System.out.println("End");
    }

    public static void doWork() {
        System.out.println("Working...");
    }
}`
};

function generateJsTrace(lines: string[]): RuntimeState[] {
  const trace: RuntimeState[] = [];

  const createState = (overrides: Partial<RuntimeState>): RuntimeState => ({
    lineNumber: 0,
    lineContent: '',
    callStack: ['main()'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
    console: [],
    variables: {},
    eventLoopStatus: 'Idle',
    description: '',
    ...overrides,
  });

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
    description: 'console.log("Start") is pushed onto the stack.'
  }));

  // Step 2: Start outputted
  trace.push(createState({
    lineNumber: 1,
    lineContent: lines[0] || '',
    callStack: ['main()'],
    console: ['Start'],
    description: '"Start" is printed to the console.'
  }));

  // Step 3: SetTimeout called
  trace.push(createState({
    lineNumber: 3,
    lineContent: lines[2] || '',
    callStack: ['main()', 'setTimeout(...)'],
    console: ['Start'],
    description: 'setTimeout is called, registering a timer in the Web API environment.'
  }));

  // Step 4: Web API starts
  trace.push(createState({
    lineNumber: 3,
    lineContent: lines[2] || '',
    callStack: ['main()'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    console: ['Start'],
    description: 'The timer starts. setTimeout finishes and is popped from the stack.'
  }));

  // Step 5: Promise called
  trace.push(createState({
    lineNumber: 7,
    lineContent: lines[6] || '',
    callStack: ['main()', 'Promise.resolve()'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    console: ['Start'],
    description: 'Promise.resolve() is called and settles immediately.'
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

  // Step 7: Log End
  trace.push(createState({
    lineNumber: 11,
    lineContent: lines[10] || '',
    callStack: ['main()', 'console.log("End")'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    microtaskQueue: ['Promise callback'],
    console: ['Start'],
    description: 'Executing console.log("End").'
  }));

  // Step 8: End outputted
  trace.push(createState({
    lineNumber: 11,
    lineContent: lines[10] || '',
    callStack: ['main()'],
    webApis: [{ id: '1', label: 'timer: 0ms' }],
    microtaskQueue: ['Promise callback'],
    console: ['Start', 'End'],
    description: '"End" is printed.'
  }));

  // Step 9: Main script ends
  trace.push(createState({
    lineNumber: 11,
    lineContent: lines[10] || '',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: ['Promise callback'],
    console: ['Start', 'End'],
    description: 'Main script execution complete. Call stack is empty.'
  }));

  // Step 10: Event Loop checks Microtasks
  trace.push(createState({
    lineNumber: 0,
    lineContent: 'Event Loop',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: ['Promise callback'],
    console: ['Start', 'End'],
    eventLoopStatus: 'Checking Microtasks',
    description: 'Event Loop checks Microtask Queue before processing the Task Queue.'
  }));

  // Step 11: Promise callback starts
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['Promise callback'],
    taskQueue: ['Timeout callback'],
    microtaskQueue: [],
    console: ['Start', 'End'],
    eventLoopStatus: 'Executing Microtask',
    description: 'Executing the Promise microtask.'
  }));

  // Step 12: Promise output
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then'],
    description: '"Promise then" is printed.'
  }));

  // Step 13: Event Loop checks Task Queue
  trace.push(createState({
    lineNumber: 0,
    lineContent: 'Event Loop',
    callStack: [],
    taskQueue: ['Timeout callback'],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then'],
    eventLoopStatus: 'Checking Tasks',
    description: 'Event Loop picks the oldest task from the Task Queue.'
  }));

  // Step 14: Timeout callback starts
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: ['Timeout callback'],
    taskQueue: [],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then'],
    description: 'Executing the Timeout callback.'
  }));

  // Step 15: Final Output
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: [],
    taskQueue: [],
    microtaskQueue: [],
    console: ['Start', 'End', 'Promise then', 'Timeout callback'],
    variables: { 'status': '"complete"' },
    description: 'Execution finished.'
  }));

  return trace;
}

function generatePythonTrace(lines: string[]): RuntimeState[] {
  const trace: RuntimeState[] = [];

  const createState = (overrides: Partial<RuntimeState>): RuntimeState => ({
    lineNumber: 0,
    lineContent: '',
    callStack: ['<module>'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
    console: [],
    variables: {},
    eventLoopStatus: 'Idle',
    description: '',
    ...overrides,
  });

  // Step 0: Start execution
  trace.push(createState({
    lineNumber: 12,
    lineContent: lines[11] || '',
    description: 'Python script execution starts at the bottom call: asyncio.run(main()).'
  }));

  // Step 1: run(main)
  trace.push(createState({
    lineNumber: 12,
    lineContent: lines[11] || '',
    callStack: ['<module>', 'asyncio.run(main)'],
    description: 'asyncio.run() initializes the event loop and schedules main().'
  }));

  // Step 2: main starts
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: ['<module>', 'asyncio.run', 'main()'],
    description: 'The main() coroutine begins execution.'
  }));

  // Step 3: Print Start
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: ['<module>', 'asyncio.run', 'main()', 'print("Start")'],
    description: 'Executing print("Start").'
  }));

  // Step 4: Start outputted
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: ['<module>', 'asyncio.run', 'main()'],
    console: ['Start'],
    description: '"Start" is printed to stdout.'
  }));

  // Step 5: await sleep
  trace.push(createState({
    lineNumber: 7,
    lineContent: lines[6] || '',
    callStack: ['<module>', 'asyncio.run', 'main()', 'asyncio.sleep(0)'],
    console: ['Start'],
    description: 'asyncio.sleep(0) is called. This yields control back to the event loop.'
  }));

  // Step 6: yielding
  trace.push(createState({
    lineNumber: 7,
    lineContent: lines[6] || '',
    callStack: ['<module>', 'asyncio.run'],
    taskQueue: ['main_resume_callback'],
    console: ['Start'],
    eventLoopStatus: 'Checking Tasks',
    description: 'The coroutine main() yields. The loop checks for pending tasks.'
  }));

  // Step 7: Resume main
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['<module>', 'asyncio.run', 'main()'],
    taskQueue: [],
    console: ['Start'],
    description: 'The event loop resumes main() coroutine.'
  }));

  // Step 8: Print Async Done
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['<module>', 'asyncio.run', 'main()', 'print("Async Done")'],
    console: ['Start'],
    description: 'Executing print("Async Done").'
  }));

  // Step 9: Async Done outputted
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['<module>', 'asyncio.run', 'main()'],
    console: ['Start', 'Async Done'],
    description: '"Async Done" printed.'
  }));

  // Step 10: Print End
  trace.push(createState({
    lineNumber: 10,
    lineContent: lines[9] || '',
    callStack: ['<module>', 'asyncio.run', 'main()', 'print("End")'],
    console: ['Start', 'Async Done'],
    description: 'Executing print("End").'
  }));

  // Step 11: End outputted
  trace.push(createState({
    lineNumber: 10,
    lineContent: lines[9] || '',
    callStack: ['<module>', 'asyncio.run', 'main()'],
    console: ['Start', 'Async Done', 'End'],
    description: '"End" printed.'
  }));

  // Step 12: Cleanup
  trace.push(createState({
    lineNumber: 12,
    lineContent: lines[11] || '',
    callStack: ['<module>'],
    console: ['Start', 'Async Done', 'End'],
    variables: { 'exit_code': '0' },
    description: 'Main coroutine finished. asyncio.run() cleans up the loop.'
  }));

  return trace;
}

function generateJavaTrace(lines: string[]): RuntimeState[] {
  const trace: RuntimeState[] = [];

  const createState = (overrides: Partial<RuntimeState>): RuntimeState => ({
    lineNumber: 0,
    lineContent: '',
    callStack: ['JVM Thread: main'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
    console: [],
    variables: {},
    eventLoopStatus: 'Idle',
    description: '',
    ...overrides,
  });

  // Step 0: Start execution
  trace.push(createState({
    lineNumber: 2,
    lineContent: lines[1] || '',
    description: 'JVM initializes. The main thread enters Main.main(String[] args).'
  }));

  // Step 1: main enters
  trace.push(createState({
    lineNumber: 3,
    lineContent: lines[2] || '',
    callStack: ['main', 'Main.main()'],
    description: 'The main method is pushed onto the stack.'
  }));

  // Step 2: System.out.println("Start")
  trace.push(createState({
    lineNumber: 3,
    lineContent: lines[2] || '',
    callStack: ['main', 'Main.main()', 'println("Start")'],
    description: 'Calling System.out.println("Start").'
  }));

  // Step 3: Start printed
  trace.push(createState({
    lineNumber: 3,
    lineContent: lines[2] || '',
    callStack: ['main', 'Main.main()'],
    console: ['Start'],
    description: '"Start" is printed to standard output.'
  }));

  // Step 4: doWork() called
  trace.push(createState({
    lineNumber: 4,
    lineContent: lines[3] || '',
    callStack: ['main', 'Main.main()', 'doWork()'],
    console: ['Start'],
    description: 'doWork() method is called and pushed onto the stack.'
  }));

  // Step 5: Working... printed
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['main', 'Main.main()', 'doWork()', 'println("Working...")'],
    console: ['Start'],
    description: 'Executing print inside doWork().'
  }));

  // Step 6: Working... outputted
  trace.push(createState({
    lineNumber: 8,
    lineContent: lines[7] || '',
    callStack: ['main', 'Main.main()', 'doWork()'],
    console: ['Start', 'Working...'],
    description: '"Working..." is printed.'
  }));

  // Step 7: doWork finishes
  trace.push(createState({
    lineNumber: 9,
    lineContent: lines[8] || '',
    callStack: ['main', 'Main.main()'],
    console: ['Start', 'Working...'],
    description: 'doWork() returns, its frame is popped from the stack.'
  }));

  // Step 8: println("End")
  trace.push(createState({
    lineNumber: 5,
    lineContent: lines[4] || '',
    callStack: ['main', 'Main.main()', 'println("End")'],
    console: ['Start', 'Working...'],
    description: 'Calling System.out.println("End").'
  }));

  // Step 9: End printed
  trace.push(createState({
    lineNumber: 5,
    lineContent: lines[4] || '',
    callStack: ['main', 'Main.main()'],
    console: ['Start', 'Working...', 'End'],
    description: '"End" is printed.'
  }));

  // Step 10: main finishes
  trace.push(createState({
    lineNumber: 6,
    lineContent: lines[5] || '',
    callStack: ['main'],
    console: ['Start', 'Working...', 'End'],
    variables: { 'thread_status': 'TERMINATED' },
    description: 'Main method finished. JVM thread completes execution.'
  }));

  return trace;
}

export function generateTrace(code: string, language: Language = 'javascript'): RuntimeState[] {
  const lines = code.split('\n');
  if (language === 'python') {
    return generatePythonTrace(lines);
  }
  if (language === 'java') {
    return generateJavaTrace(lines);
  }
  return generateJsTrace(lines);
}
