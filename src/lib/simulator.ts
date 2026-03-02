export type Language = 'javascript' | 'python' | 'java' | 'cpp' | 'go' | 'typescript';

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
  typescript: `interface User {
  id: number;
  name: string;
}

const user: User = { id: 1, name: "Alice" };
console.log(\`Hello, \${user.name}\`);

async function fetchData() {
  return "Data received";
}

fetchData().then(console.log);`,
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
}`,
  cpp: `#include <iostream>
#include <vector>

int main() {
    std::cout << "Allocating memory..." << std::endl;
    std::vector<int>* vec = new std::vector<int>{1, 2, 3};
    
    std::cout << "Vector size: " << vec->size() << std::endl;
    
    delete vec; // Manual cleanup
    return 0;
}`,
  go: `package main

import (
    "fmt"
    "time"
)

func main() {
    fmt.Println("Main start")
    
    go func() {
        fmt.Println("Goroutine running")
    }()
    
    time.Sleep(10 * time.Millisecond)
    fmt.Println("Main end")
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

  trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', description: 'Program starts. main() pushed to stack.' }));
  trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', callStack: ['main()', 'console.log("Start")'], description: 'Calling console.log.' }));
  trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', console: ['Start'], description: '"Start" printed.' }));
  trace.push(createState({ lineNumber: 3, lineContent: lines[2] || '', callStack: ['main()', 'setTimeout(...)'], console: ['Start'], description: 'setTimeout registers a Web API timer.' }));
  trace.push(createState({ lineNumber: 3, lineContent: lines[2] || '', webApis: [{ id: '1', label: 'Timer (0ms)' }], console: ['Start'], description: 'Timer started in browser environment.' }));
  trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', callStack: ['main()', 'Promise.resolve()'], webApis: [{ id: '1', label: 'Timer (0ms)' }], console: ['Start'], description: 'Promise settled immediately.' }));
  trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', microtaskQueue: ['Promise.then()'], webApis: [{ id: '1', label: 'Timer (0ms)' }], console: ['Start'], description: 'Microtask queued.' }));
  trace.push(createState({ lineNumber: 11, lineContent: lines[10] || '', callStack: ['main()', 'console.log("End")'], microtaskQueue: ['Promise.then()'], webApis: [{ id: '1', label: 'Timer (0ms)' }], console: ['Start'], description: 'Logging "End".' }));
  trace.push(createState({ lineNumber: 11, lineContent: lines[10] || '', console: ['Start', 'End'], microtaskQueue: ['Promise.then()'], taskQueue: ['Timeout Callback'], description: 'Script ends. Event loop checks microtasks.' }));
  trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', callStack: ['Promise Callback'], console: ['Start', 'End'], taskQueue: ['Timeout Callback'], eventLoopStatus: 'Microtasks', description: 'Executing Promise microtask.' }));
  trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', console: ['Start', 'End', 'Promise then'], taskQueue: ['Timeout Callback'], description: 'Promise output logged.' }));
  trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', callStack: ['Timeout Callback'], console: ['Start', 'End', 'Promise then'], eventLoopStatus: 'Tasks', description: 'Executing Macrotask (Timeout).' }));
  trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', console: ['Start', 'End', 'Promise then', 'Timeout callback'], description: 'Execution complete.' }));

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

  trace.push(createState({ lineNumber: 12, lineContent: lines[11] || '', description: 'Python initializes the asyncio event loop.' }));
  trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', callStack: ['<module>', 'main()'], description: 'main() coroutine starts.' }));
  trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', console: ['Start'], description: '"Start" printed.' }));
  trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', callStack: ['<module>', 'main()', 'await asyncio.sleep(0)'], description: 'await yields control to the loop.' }));
  trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', callStack: ['<module>'], eventLoopStatus: 'Loop Polling', description: 'Loop checks for ready tasks.' }));
  trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', callStack: ['<module>', 'main()'], console: ['Start'], description: 'main() resumed.' }));
  trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', console: ['Start', 'Async Done'], description: '"Async Done" printed.' }));
  trace.push(createState({ lineNumber: 10, lineContent: lines[9] || '', console: ['Start', 'Async Done', 'End'], description: 'Final print executed.' }));

  return trace;
}

function generateJavaTrace(lines: string[]): RuntimeState[] {
  const trace: RuntimeState[] = [];
  const createState = (overrides: Partial<RuntimeState>): RuntimeState => ({
    lineNumber: 0,
    lineContent: '',
    callStack: ['Thread: main'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
    console: [],
    variables: {},
    eventLoopStatus: 'N/A',
    description: '',
    ...overrides,
  });

  trace.push(createState({ lineNumber: 3, lineContent: lines[2] || '', callStack: ['main', 'Main.main()'], description: 'Java Virtual Machine calls main().' }));
  trace.push(createState({ lineNumber: 3, lineContent: lines[2] || '', console: ['Start'], description: 'System.out.println executed.' }));
  trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', callStack: ['main', 'Main.main()', 'doWork()'], description: 'doWork() method pushed to stack.' }));
  trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', console: ['Start', 'Working...'], description: 'Inner method execution.' }));
  trace.push(createState({ lineNumber: 9, lineContent: lines[8] || '', callStack: ['main', 'Main.main()'], description: 'doWork() returns (popped).' }));
  trace.push(createState({ lineNumber: 5, lineContent: lines[4] || '', console: ['Start', 'Working...', 'End'], description: 'Final output.' }));

  return trace;
}

function generateCppTrace(lines: string[]): RuntimeState[] {
  const trace: RuntimeState[] = [];
  const createState = (overrides: Partial<RuntimeState>): RuntimeState => ({
    lineNumber: 0,
    lineContent: '',
    callStack: ['Stack Frame: main'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
    console: [],
    variables: {},
    eventLoopStatus: 'N/A',
    description: '',
    ...overrides,
  });

  trace.push(createState({ lineNumber: 5, lineContent: lines[4] || '', description: 'C++ entry point: main().' }));
  trace.push(createState({ lineNumber: 5, lineContent: lines[4] || '', console: ['Allocating memory...'], description: 'Output to std::cout.' }));
  trace.push(createState({ lineNumber: 6, lineContent: lines[5] || '', variables: { 'vec': '0x7ff7bfe0 (Heap)' }, description: 'Memory allocated on the HEAP via "new".' }));
  trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', console: ['Allocating memory...', 'Vector size: 3'], description: 'Accessing heap-allocated memory.' }));
  trace.push(createState({ lineNumber: 10, lineContent: lines[9] || '', variables: { 'vec': 'DELETED' }, description: 'Manual memory cleanup via "delete".' }));

  return trace;
}

function generateGoTrace(lines: string[]): RuntimeState[] {
  const trace: RuntimeState[] = [];
  const createState = (overrides: Partial<RuntimeState>): RuntimeState => ({
    lineNumber: 0,
    lineContent: '',
    callStack: ['G1: main'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
    console: [],
    variables: {},
    eventLoopStatus: 'Scheduler',
    description: '',
    ...overrides,
  });

  trace.push(createState({ lineNumber: 9, lineContent: lines[8] || '', description: 'Go Runtime initializes scheduler.' }));
  trace.push(createState({ lineNumber: 9, lineContent: lines[8] || '', console: ['Main start'], description: 'fmt.Println in main goroutine.' }));
  trace.push(createState({ lineNumber: 11, lineContent: lines[10] || '', taskQueue: ['G2 (Anonymous)'], description: 'New Goroutine (G2) spawned and added to run queue.' }));
  trace.push(createState({ lineNumber: 15, lineContent: lines[14] || '', callStack: ['G1: main', 'time.Sleep()'], description: 'G1 sleeps, giving G2 a chance to run.' }));
  trace.push(createState({ lineNumber: 12, lineContent: lines[11] || '', callStack: ['G2: func()'], taskQueue: [], console: ['Main start', 'Goroutine running'], description: 'Scheduler context switches to G2.' }));
  trace.push(createState({ lineNumber: 16, lineContent: lines[15] || '', callStack: ['G1: main'], console: ['Main start', 'Goroutine running', 'Main end'], description: 'G1 resumes and completes.' }));

  return trace;
}

export function generateTrace(code: string, language: Language = 'javascript'): RuntimeState[] {
  const lines = code.split('\n');
  switch (language) {
    case 'python': return generatePythonTrace(lines);
    case 'java': return generateJavaTrace(lines);
    case 'cpp': return generateCppTrace(lines);
    case 'go': return generateGoTrace(lines);
    case 'typescript': return generateJsTrace(lines); // TS trace similar to JS for this visualizer
    default: return generateJsTrace(lines);
  }
}
