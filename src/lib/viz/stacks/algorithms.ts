import type { VizStep } from '../types';
import { fmtStack, stackStep } from './engine';

const matchMap: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
const openSet = new Set(['(', '[', '{']);

export function buildBalancedSteps(input: string): VizStep[] {
  const expr = (input || '{[()]}').trim();
  const steps: VizStep[] = [];
  const stack: string[] = [];
  steps.push(stackStep({ stack, message: `Initialize: empty stack. Expression: "${expr}"`, operation: 'Initialize', inputSummary: expr, stats: [{ label: 'Index', value: '-' }, { label: 'Current char', value: '-' }, { label: 'Stack', value: '[]' }, { label: 'Size', value: 0 }] }));
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (openSet.has(ch)) {
      stack.push(ch);
      steps.push(stackStep({ stack, stackStates: stack.map((_, idx) => idx === stack.length - 1 ? 'active' : 'default'), message: `Step ${i + 1}: Read '${ch}' (opening). Push onto stack.`, operation: 'Push', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Current char', value: ch }, { label: 'Action', value: 'push' }, { label: 'Stack', value: fmtStack(stack) }, { label: 'Size', value: stack.length }] }));
    } else if (matchMap[ch]) {
      const expected = matchMap[ch];
      if (stack.length === 0) {
        steps.push(stackStep({ stack, message: `Step ${i + 1}: Read '${ch}' but stack is empty. No matching '${expected}'. Unbalanced.`, operation: 'Mismatch', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Current char', value: ch }, { label: 'Expected', value: expected }, { label: 'Stack', value: '[]' }], found: false, done: true }));
        return steps;
      }
      const top = stack[stack.length - 1];
      if (top !== expected) {
        steps.push(stackStep({ stack, stackStates: stack.map((_, idx) => idx === stack.length - 1 ? 'compare' : 'default'), message: `Step ${i + 1}: Read '${ch}'. Expected '${expected}' but TOP is '${top}'. Unbalanced.`, operation: 'Mismatch', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Current char', value: ch }, { label: 'Expected', value: expected }, { label: 'TOP', value: top }, { label: 'Stack', value: fmtStack(stack) }], found: false, done: true }));
        return steps;
      }
      stack.pop();
      steps.push(stackStep({ stack, message: `Step ${i + 1}: Read '${ch}'. Matches TOP '${expected}'. Pop stack.`, operation: 'Pop/Match', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Current char', value: ch }, { label: 'Matched', value: `${expected}${ch}` }, { label: 'Stack', value: fmtStack(stack) }, { label: 'Size', value: stack.length }] }));
    } else {
      steps.push(stackStep({ stack, message: `Step ${i + 1}: Read '${ch}' (ignored).`, operation: 'Read', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Current char', value: ch }, { label: 'Stack', value: fmtStack(stack) }] }));
    }
  }
  const balanced = stack.length === 0;
  steps.push(stackStep({ stack, message: balanced ? `Finalization: stack is empty. Expression is balanced.` : `Finalization: stack not empty (${fmtStack(stack)}). Expression is unbalanced.`, operation: 'Finalize', inputSummary: expr, stats: [{ label: 'Stack', value: fmtStack(stack) }, { label: 'Size', value: stack.length }, { label: 'Balanced', value: balanced ? 'yes' : 'no' }], found: balanced, done: true }));
  return steps;
}

export function buildValidParenthesesSteps(input: string): VizStep[] { return buildBalancedSteps(input || '()[]{}'); }

const prec: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
const isOp = (c: string) => ['+', '-', '*', '/', '^'].includes(c);
const isAlphaNum = (c: string) => /[A-Za-z0-9]/.test(c);

export function buildInfixToPostfixSteps(input: string): VizStep[] {
  const expr = (input || 'A+B*(C-D)').replace(/\s+/g, '');
  const stack: string[] = []; let output = '';
  const steps: VizStep[] = [];
  steps.push(stackStep({ stack, message: `Initialize. Infix: "${expr}"`, operation: 'Initialize', inputSummary: expr, stats: [{ label: 'Index', value: '-' }, { label: 'Token', value: '-' }, { label: 'Output', value: '""' }, { label: 'Stack', value: '[]' }] }));
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (isAlphaNum(ch)) {
      output += ch;
      steps.push(stackStep({ stack, message: `Read '${ch}': operand → append to output.`, operation: 'Output', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Token', value: ch }, { label: 'Output', value: output }, { label: 'Stack', value: fmtStack(stack) }] }));
    } else if (ch === '(') {
      stack.push(ch);
      steps.push(stackStep({ stack, stackStates: stack.map((_, j) => j === stack.length - 1 ? 'active' : 'default'), message: `Read '(': push onto stack.`, operation: 'Push', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Token', value: ch }, { label: 'Output', value: output }, { label: 'Stack', value: fmtStack(stack) }] }));
    } else if (ch === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') { output += stack.pop(); }
      if (stack.length && stack[stack.length - 1] === '(') stack.pop();
      steps.push(stackStep({ stack, message: `Read ')': pop operators to output until '('.`, operation: 'Pop to output', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Token', value: ch }, { label: 'Output', value: output }, { label: 'Stack', value: fmtStack(stack) }] }));
    } else if (isOp(ch)) {
      while (stack.length && isOp(stack[stack.length - 1]) && ((prec[stack[stack.length - 1]] > prec[ch]) || (prec[stack[stack.length - 1]] === prec[ch] && ch !== '^'))) {
        output += stack.pop();
      }
      stack.push(ch);
      steps.push(stackStep({ stack, stackStates: stack.map((_, j) => j === stack.length - 1 ? 'active' : 'default'), message: `Read operator '${ch}': pop higher/equal precedence, then push.`, operation: 'Operator', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Token', value: ch }, { label: 'Output', value: output }, { label: 'Stack', value: fmtStack(stack) }] }));
    }
  }
  while (stack.length) output += stack.pop();
  steps.push(stackStep({ stack, message: `Done. Postfix: "${output}"`, operation: 'Finalize', inputSummary: expr, stats: [{ label: 'Output', value: output }, { label: 'Stack', value: '[]' }], done: true, found: true }));
  return steps;
}

export function buildInfixToPrefixSteps(input: string): VizStep[] {
  const expr = (input || 'A+B*(C-D)').replace(/\s+/g, '');
  const rev = expr.split('').reverse().map(c => c === '(' ? ')' : c === ')' ? '(' : c).join('');
  const steps = buildInfixToPostfixSteps(rev);
  // annotate as prefix process
  return steps.map((s, i) => ({ ...s, inputSummary: expr, message: i === 0 ? `Reverse+swap brackets: "${rev}". Convert, then reverse output for prefix.` : s.message, stats: s.stats }));
}

function tokenizePostfix(expr: string): string[] {
  const t = expr.trim();
  if (t.includes(' ')) return t.split(/\s+/).filter(Boolean);
  return t.split('');
}
function tokenizePrefix(expr: string): string[] { return tokenizePostfix(expr); }

export function buildPostfixEvalSteps(input: string): VizStep[] {
  const expr = (input || '23*54*+').trim();
  const tokens = tokenizePostfix(expr);
  const stack: number[] = []; const steps: VizStep[] = [];
  steps.push(stackStep({ stack, message: `Initialize postfix evaluation: "${expr}"`, operation: 'Initialize', inputSummary: expr, stats: [{ label: 'Index', value: '-' }, { label: 'Token', value: '-' }, { label: 'Stack', value: '[]' }] }));
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (/^-?\d+$/.test(tok)) {
      const v = Number(tok); stack.push(v);
      steps.push(stackStep({ stack, stackStates: stack.map((_, j) => j === stack.length - 1 ? 'active' : 'default'), message: `Token '${tok}': operand → push ${v}.`, operation: 'Push operand', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Token', value: tok }, { label: 'Stack', value: fmtStack(stack) }] }));
    } else if (['+', '-', '*', '/', '^'].includes(tok) && stack.length >= 2) {
      const b = stack.pop()!; const a = stack.pop()!;
      let r = 0; if (tok === '+') r = a + b; else if (tok === '-') r = a - b; else if (tok === '*') r = a * b; else if (tok === '/') r = Math.trunc(a / b); else r = Math.pow(a, b);
      stack.push(r);
      steps.push(stackStep({ stack, stackStates: stack.map((_, j) => j === stack.length - 1 ? 'found' : 'default'), message: `Token '${tok}': pop ${a}, ${b} → ${a} ${tok} ${b} = ${r}. Push result.`, operation: 'Apply operator', inputSummary: expr, stats: [{ label: 'Index', value: i }, { label: 'Token', value: tok }, { label: 'Operands', value: `${a},${b}` }, { label: 'Result', value: r }, { label: 'Stack', value: fmtStack(stack) }] }));
    }
  }
  steps.push(stackStep({ stack, message: `Done. Result = ${stack.length ? stack[stack.length - 1] : 'n/a'}.`, operation: 'Finalize', inputSummary: expr, stats: [{ label: 'Result', value: stack.length ? stack[stack.length - 1] : 'n/a' }, { label: 'Stack', value: fmtStack(stack) }], done: true, found: true }));
  return steps;
}

export function buildPrefixEvalSteps(input: string): VizStep[] {
  const expr = (input || '+ 2 3').trim();
  const tokens = tokenizePrefix(expr).reverse();
  const stack: number[] = []; const steps: VizStep[] = [];
  steps.push(stackStep({ stack, message: `Initialize prefix evaluation (scan right-to-left): "${expr}"`, operation: 'Initialize', inputSummary: expr, stats: [{ label: 'Index', value: '-' }, { label: 'Token', value: '-' }, { label: 'Stack', value: '[]' }] }));
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (/^-?\d+$/.test(tok)) {
      const v = Number(tok); stack.push(v);
      steps.push(stackStep({ stack, stackStates: stack.map((_, j) => j === stack.length - 1 ? 'active' : 'default'), message: `Token '${tok}': operand → push ${v}.`, operation: 'Push operand', inputSummary: expr, stats: [{ label: 'Scan', value: `R->L ${i}` }, { label: 'Token', value: tok }, { label: 'Stack', value: fmtStack(stack) }] }));
    } else if (['+', '-', '*', '/', '^'].includes(tok) && stack.length >= 2) {
      const a = stack.pop()!; const b = stack.pop()!;
      let r = 0; if (tok === '+') r = a + b; else if (tok === '-') r = a - b; else if (tok === '*') r = a * b; else if (tok === '/') r = Math.trunc(a / b); else r = Math.pow(a, b);
      stack.push(r);
      steps.push(stackStep({ stack, stackStates: stack.map((_, j) => j === stack.length - 1 ? 'found' : 'default'), message: `Token '${tok}': pop ${a}, ${b} → ${a} ${tok} ${b} = ${r}.`, operation: 'Apply operator', inputSummary: expr, stats: [{ label: 'Scan', value: `R->L ${i}` }, { label: 'Token', value: tok }, { label: 'Result', value: r }, { label: 'Stack', value: fmtStack(stack) }] }));
    }
  }
  steps.push(stackStep({ stack, message: `Done. Result = ${stack.length ? stack[stack.length - 1] : 'n/a'}.`, operation: 'Finalize', inputSummary: expr, stats: [{ label: 'Result', value: stack.length ? stack[stack.length - 1] : 'n/a' }], done: true, found: true }));
  return steps;
}

export function buildReverseStringSteps(input: string): VizStep[] {
  const s = (input || 'hello');
  const stack: string[] = []; const steps: VizStep[] = [];
  steps.push(stackStep({ stack, message: `Initialize. String: "${s}"`, operation: 'Initialize', inputSummary: s, stats: [{ label: 'Phase', value: 'push' }, { label: 'Original', value: s }] }));
  for (let i = 0; i < s.length; i++) {
    stack.push(s[i]);
    steps.push(stackStep({ stack, stackStates: stack.map((_, j) => j === stack.length - 1 ? 'active' : 'default'), message: `Push '${s[i]}' (index ${i}).`, operation: 'Push', inputSummary: s, stats: [{ label: 'Index', value: i }, { label: 'Char', value: s[i] }, { label: 'Stack', value: fmtStack(stack) }] }));
  }
  let out = '';
  while (stack.length) {
    const c = stack.pop()!; out += c;
    steps.push(stackStep({ stack, message: `Pop '${c}' → append to result ("${out}").`, operation: 'Pop', inputSummary: s, stats: [{ label: 'Popped', value: c }, { label: 'Reversed', value: out }, { label: 'Stack', value: fmtStack(stack) }], done: stack.length === 0 }));
  }
  if (!s.length) steps.push(stackStep({ stack: [], message: 'Empty string.', operation: 'Finalize', inputSummary: s, done: true }));
  return steps;
}
