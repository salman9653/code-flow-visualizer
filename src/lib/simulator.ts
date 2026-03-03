export type Language = 'javascript' | 'python' | 'java' | 'cpp' | 'go' | 'typescript';

export type HeapBlock = {
  address: string;
  label: string;
  size: number;
  status: 'active' | 'leaked' | 'freed';
};

export type NetworkRequest = {
  id: string;
  url: string;
  method: string;
  status: 'pending' | 'resolving' | 'completed';
  progress: number;
};

export type RuntimeState = {
  lineNumber: number;
  lineContent: string;
  callStack: string[];
  webApis: { id: string; label: string; timer?: number }[];
  taskQueue: string[];
  microtaskQueue: string[];
  console: string[];
  variables: Record<string, string>;
  heap: HeapBlock[];
  network: NetworkRequest[];
  eventLoopStatus: string;
  description: string;
};

export interface CodeExample {
  id: string;
  label: string;
  code: string;
}

export const LANGUAGE_EXAMPLES: Record<Language, CodeExample[]> = {
  javascript: [
    {
      id: 'js-network',
      label: 'Fetch & Network I/O',
      code: `console.log("Requesting data...");

fetch("https://api.codeflow.dev/v1/user")
  .then(response => {
    console.log("Response received!");
  });

console.log("Continuing execution...");`
    },
    {
      id: 'js-event-loop',
      label: 'Event Loop & Promises',
      code: `console.log("Start");

setTimeout(() => {
  console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise then");
});

console.log("End");`
    },
    {
      id: 'js-async-await',
      label: 'Async / Await Flow',
      code: `async function main() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}

console.log("Start");
main();
console.log("End");`
    },
    {
      id: 'js-closure',
      label: 'Closure Counter',
      code: `function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter());
console.log(counter());`
    },
    {
      id: 'js-fibonacci',
      label: 'Recursive Fibonacci',
      code: `function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

console.log("Fib(3) is: " + fib(3));`
    }
  ],
  typescript: [
    {
      id: 'ts-basics',
      label: 'Interfaces & Async',
      code: `interface User {
  id: number;
  name: string;
}

const user: User = { id: 1, name: "Alice" };
console.log(\`Hello, \${user.name}\`);

async function fetchData() {
  return "Data received";
}

fetchData().then(console.log);`
    },
    {
      id: 'ts-generics',
      label: 'Generics (Identity)',
      code: `function identity<T>(arg: T): T {
  return arg;
}

let output1 = identity<string>("myString");
let output2 = identity<number>(100);

console.log(output1);
console.log(output2);`
    }
  ],
  python: [
    {
      id: 'py-asyncio',
      label: 'Asyncio Basics',
      code: `import asyncio

async function main():
    print("Start")
    
    # Simulate an async task
    await asyncio.sleep(0)
    print("Async Done")

    print("End")

asyncio.run(main())`
    },
    {
      id: 'py-list-comp',
      label: 'List Comprehension',
      code: `numbers = [1, 2, 3, 4, 5]
squares = [n**2 for n in numbers if n % 2 == 0]

print(f"Original: {numbers}")
print(f"Squares of even: {squares}")`
    },
    {
      id: 'py-factorial',
      label: 'Recursive Factorial',
      code: `def factorial(n):
    if n == 1:
        return 1
    return n * factorial(n - 1)

print(f"Factorial of 3: {factorial(3)}")`
    }
  ],
  java: [
    {
      id: 'java-methods',
      label: 'Method Stack Frames',
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Start");
        doWork();
        System.out.println("End");
    }

    public static void doWork() {
        System.out.println("Working...");
    }
}`
    },
    {
      id: 'java-inheritance',
      label: 'OOP Inheritance',
      code: `class Animal {
    void sound() { System.out.println("Making sound..."); }
}

class Dog extends Animal {
    void sound() { System.out.println("Barking..."); }
}

public class Main {
    public static void main(String[] args) {
        Animal myDog = new Dog();
        myDog.sound();
    }
}`
    }
  ],
  cpp: [
    {
      id: 'cpp-memory',
      label: 'Heap Allocation (new/delete)',
      code: `#include <iostream>
#include <vector>

int main() {
    std::cout << "Allocating memory..." << std::endl;
    std::vector<int>* vec = new std::vector<int>{1, 2, 3};
    
    std::cout << "Vector size: " << vec->size() << std::endl;
    
    delete vec; // Manual cleanup
    return 0;
}`
    },
    {
      id: 'cpp-pointers',
      label: 'Pointers & References',
      code: `#include <iostream>

int main() {
    int val = 42;
    int* ptr = &val;
    int& ref = val;

    std::cout << "Value: " << val << std::endl;
    std::cout << "Pointer value: " << *ptr << std::endl;
    
    ref = 100;
    std::cout << "New value: " << val << std::endl;
    
    return 0;
}`
    }
  ],
  go: [
    {
      id: 'go-concurrency',
      label: 'Goroutine Basics',
      code: `package main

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
    },
    {
      id: 'go-channels',
      label: 'Channel Communication',
      code: `package main

import "fmt"

func main() {
    messages := make(chan string)

    go func() {
        messages <- "ping"
    }()

    msg := <-messages
    fmt.Println(msg)
}`
    }
  ]
};

export const DEFAULT_SNIPPETS: Record<Language, string> = {
  javascript: LANGUAGE_EXAMPLES.javascript[0].code,
  typescript: LANGUAGE_EXAMPLES.typescript[0].code,
  python: LANGUAGE_EXAMPLES.python[0].code,
  java: LANGUAGE_EXAMPLES.java[0].code,
  cpp: LANGUAGE_EXAMPLES.cpp[0].code,
  go: LANGUAGE_EXAMPLES.go[0].code,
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
    heap: [],
    network: [],
    eventLoopStatus: 'Idle',
    description: '',
    ...overrides,
  });

  if (lines.some(l => l.includes('fetch'))) {
    trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', description: 'Program starts. main() pushed to stack.' }));
    trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', callStack: ['main()', 'console.log("Req...")'], description: 'Calling console.log.' }));
    trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', console: ['Requesting data...'], description: 'Log printed.' }));
    trace.push(createState({ lineNumber: 3, lineContent: lines[2] || '', callStack: ['main()', 'fetch(...)'], description: 'fetch() initiated. It leaves the JS thread.' }));
    trace.push(createState({ 
      lineNumber: 3, 
      lineContent: lines[2] || '', 
      webApis: [{ id: 'f1', label: 'Network Request' }], 
      network: [{ id: 'f1', url: 'api.codeflow.dev', method: 'GET', status: 'pending', progress: 10 }],
      description: 'Request sent to Web API environment.' 
    }));
    trace.push(createState({ 
      lineNumber: 8, 
      lineContent: lines[7] || '', 
      callStack: ['main()', 'console.log("Cont...")'], 
      network: [{ id: 'f1', url: 'api.codeflow.dev', method: 'GET', status: 'pending', progress: 40 }],
      console: ['Requesting data...'],
      description: 'JS execution continues while network I/O is off-thread.' 
    }));
    trace.push(createState({ 
      lineNumber: 8, 
      lineContent: lines[7] || '', 
      console: ['Requesting data...', 'Continuing execution...'], 
      network: [{ id: 'f1', url: 'api.codeflow.dev', method: 'GET', status: 'resolving', progress: 70 }],
      description: 'Main script ends. Call stack is now empty.' 
    }));
    trace.push(createState({ 
      lineNumber: 4, 
      lineContent: lines[3] || '', 
      network: [{ id: 'f1', url: 'api.codeflow.dev', method: 'GET', status: 'completed', progress: 100 }],
      microtaskQueue: ['fetch.then() callback'],
      description: 'Network response received. Callback queued in Microtask Queue.' 
    }));
    trace.push(createState({ 
      lineNumber: 4, 
      lineContent: lines[3] || '', 
      callStack: ['fetch callback'], 
      eventLoopStatus: 'Microtasks',
      console: ['Requesting data...', 'Continuing execution...'],
      description: 'Event Loop picks callback from Microtask Queue.' 
    }));
    trace.push(createState({ 
      lineNumber: 5, 
      lineContent: lines[4] || '', 
      console: ['Requesting data...', 'Continuing execution...', 'Response received!'],
      description: 'Callback executed. Final output logged.' 
    }));
  } else if (lines.some(l => l.includes('setTimeout'))) {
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
  } else if (lines.some(l => l.includes('async function'))) {
    trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', description: 'Defining async function main().' }));
    trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', callStack: ['main()', 'console.log("Start")'], description: 'Program entry.' }));
    trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', console: ['Start'], description: '"Start" logged.' }));
    trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', callStack: ['main()', 'main()'], description: 'Entering async function main().' }));
    trace.push(createState({ lineNumber: 2, lineContent: lines[1] || '', callStack: ['main()', 'main()', 'console.log("A")'], console: ['Start'], description: 'Executing main() logic.' }));
    trace.push(createState({ lineNumber: 2, lineContent: lines[1] || '', console: ['Start', 'A'], description: '"A" logged inside main().' }));
    trace.push(createState({ lineNumber: 3, lineContent: lines[2] || '', callStack: ['main()', 'main()'], microtaskQueue: ['main() resumption'], description: 'await yields control back to main thread.' }));
    trace.push(createState({ lineNumber: 9, lineContent: lines[8] || '', callStack: ['main()', 'console.log("End")'], microtaskQueue: ['main() resumption'], console: ['Start', 'A'], description: 'Main thread continues while main() is suspended.' }));
    trace.push(createState({ lineNumber: 9, lineContent: lines[8] || '', console: ['Start', 'A', 'End'], description: '"End" logged.' }));
    trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', callStack: ['main() resumed'], console: ['Start', 'A', 'End'], description: 'Microtask queue triggers, resuming main().' }));
    trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', console: ['Start', 'A', 'End', 'B'], description: '"B" logged after await.' }));
  } else {
    trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', description: 'Initializing program execution.' }));
    trace.push(createState({ lineNumber: lines.length, lineContent: lines[lines.length - 1] || '', description: 'Processing script lines synchronously.' }));
    const lastLine = lines.findIndex(l => l.includes('console.log'));
    if (lastLine !== -1) {
      trace.push(createState({ lineNumber: lastLine + 1, lineContent: lines[lastLine] || '', console: ['Execution Result...'], description: 'Logging final output.' }));
    }
  }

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
    heap: [],
    network: [],
    eventLoopStatus: 'Idle',
    description: '',
    ...overrides,
  });

  if (lines.some(l => l.includes('asyncio'))) {
    trace.push(createState({ lineNumber: 12, lineContent: lines[11] || '', description: 'Python initializes the asyncio event loop.' }));
    trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', callStack: ['<module>', 'main()'], description: 'main() coroutine starts.' }));
    trace.push(createState({ lineNumber: 4, lineContent: lines[3] || '', console: ['Start'], description: '"Start" printed.' }));
    trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', callStack: ['<module>', 'main()', 'await asyncio.sleep(0)'], description: 'await yields control to the loop.' }));
    trace.push(createState({ lineNumber: 7, lineContent: lines[6] || '', callStack: ['<module>'], eventLoopStatus: 'Loop Polling', description: 'Loop checks for ready tasks.' }));
    trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', callStack: ['<module>', 'main()'], console: ['Start'], description: 'main() resumed.' }));
    trace.push(createState({ lineNumber: 8, lineContent: lines[7] || '', console: ['Start', 'Async Done'], description: '"Async Done" printed.' }));
    trace.push(createState({ lineNumber: 10, lineContent: lines[9] || '', console: ['Start', 'Async Done', 'End'], description: 'Final print executed.' }));
  } else {
    trace.push(createState({ lineNumber: 1, lineContent: lines[0] || '', description: 'Initializing Python script.' }));
    const lastLine = lines.findIndex(l => l.includes('print'));
    if (lastLine !== -1) {
      trace.push(createState({ lineNumber: lastLine + 1, lineContent: lines[lastLine] || '', console: ['Result output...'], description: 'Printing results.' }));
    }
  }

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
    heap: [],
    network: [],
    eventLoopStatus: 'N/A',
    description: '',
    ...overrides,
  });

  const mainLine = lines.findIndex(l => l.includes('public static void main'));
  trace.push(createState({ lineNumber: mainLine + 1, lineContent: lines[mainLine] || '', callStack: ['main', 'Main.main()'], description: 'Java Virtual Machine calls main().' }));
  
  if (lines.some(l => l.includes('doWork'))) {
    trace.push(createState({ lineNumber: mainLine + 2, lineContent: lines[mainLine + 1] || '', console: ['Start'], description: 'System.out.println executed.' }));
    trace.push(createState({ lineNumber: mainLine + 3, lineContent: lines[mainLine + 2] || '', callStack: ['main', 'Main.main()', 'doWork()'], description: 'doWork() method pushed to stack.' }));
  } else {
    trace.push(createState({ 
      lineNumber: mainLine + 1, 
      lineContent: lines[mainLine] || '', 
      heap: [{ address: '0x1A2B', label: 'Animal/Dog', size: 16, status: 'active' }],
      description: 'JVM allocating memory for new object on the heap.' 
    }));
  }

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
    heap: [],
    network: [],
    eventLoopStatus: 'N/A',
    description: '',
    ...overrides,
  });

  const mainLine = lines.findIndex(l => l.includes('int main()'));
  
  if (lines.some(l => l.includes('new'))) {
    trace.push(createState({ lineNumber: mainLine + 1, lineContent: lines[mainLine] || '', description: 'C++ entry point: main().' }));
    trace.push(createState({ lineNumber: mainLine + 2, lineContent: lines[mainLine + 1] || '', description: 'Preparing to allocate memory.' }));
    trace.push(createState({ 
      lineNumber: mainLine + 3, 
      lineContent: lines[mainLine + 2] || '', 
      variables: { 'vec': '0x7ff7' },
      heap: [{ address: '0x7ff7', label: 'std::vector<int>', size: 24, status: 'active' }],
      description: 'Memory allocated on the HEAP via new operator.' 
    }));
    trace.push(createState({ 
      lineNumber: mainLine + 5, 
      lineContent: lines[mainLine + 4] || '', 
      console: ['Vector size: 3'],
      heap: [{ address: '0x7ff7', label: 'std::vector<int>', size: 24, status: 'active' }],
      description: 'Accessing heap memory.' 
    }));
    trace.push(createState({ 
      lineNumber: mainLine + 7, 
      lineContent: lines[mainLine + 6] || '', 
      heap: [{ address: '0x7ff7', label: 'std::vector<int>', size: 24, status: 'freed' }],
      description: 'Memory released via delete operator.' 
    }));
  } else if (lines.some(l => l.includes('*ptr'))) {
    trace.push(createState({ lineNumber: mainLine + 1, lineContent: lines[mainLine] || '', description: 'Main started.' }));
    trace.push(createState({ lineNumber: mainLine + 2, lineContent: lines[mainLine + 1] || '', variables: { 'val': '42' }, description: 'Stack variable allocated.' }));
    trace.push(createState({ lineNumber: mainLine + 3, lineContent: lines[mainLine + 2] || '', variables: { 'val': '42', 'ptr': '&val' }, description: 'Pointer holds stack address.' }));
  }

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
    heap: [],
    network: [],
    eventLoopStatus: 'Scheduler',
    description: '',
    ...overrides,
  });

  const mainLine = lines.findIndex(l => l.includes('func main()'));
  trace.push(createState({ lineNumber: mainLine + 1, lineContent: lines[mainLine] || '', description: 'Go Runtime initializes scheduler.' }));
  
  if (lines.some(l => l.includes('go func'))) {
    trace.push(createState({ lineNumber: mainLine + 3, lineContent: 'go func() {...}', taskQueue: ['G2 (New)'], description: 'Spawning new Goroutine G2.' }));
  } else if (lines.some(l => l.includes('chan'))) {
    trace.push(createState({ lineNumber: mainLine + 2, lineContent: 'chan string', variables: { 'messages': 'Channel' }, description: 'Creating communication channel.' }));
  }

  return trace;
}

export function generateTrace(code: string, language: Language = 'javascript'): RuntimeState[] {
  const lines = code.split('\n');
  switch (language) {
    case 'python': return generatePythonTrace(lines);
    case 'java': return generateJavaTrace(lines);
    case 'cpp': return generateCppTrace(lines);
    case 'go': return generateGoTrace(lines);
    case 'typescript': return generateJsTrace(lines);
    default: return generateJsTrace(lines);
  }
}
