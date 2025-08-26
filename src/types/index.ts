export type Test = {
  id: string;
  name: string;
  description: string;
  code: string;
};

export type TestResult = {
  id: string;
  action: string;
  status: 'pass' | 'fail' | 'info';
  details: string;
  timestamp: number;
};
