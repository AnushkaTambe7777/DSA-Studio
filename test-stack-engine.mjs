import { buildBalancedSteps, buildInfixToPostfixSteps, buildPostfixEvalSteps, buildNextGreaterSteps, buildStockSpanSteps, buildDailyTemperaturesSteps, buildLargestRectangleSteps, buildMinStackSteps, buildBasicOpsSteps, buildPushPopSteps } from './src/lib/viz/stacks/index.ts';

function last(s){return s[s.length-1]}
function check(name, steps, expect){
  const ok = expect(steps);
  console.log((ok?'OK':'FAIL')+': '+name+' steps='+steps.length+' last='+JSON.stringify({msg:last(steps).message, stats:last(steps).stats, found:last(steps).found, stack:last(steps).stack}));
}
check('Balanced {[()]}', buildBalancedSteps('{[()]}'), s=>s.length>=7 && last(s).found===true && last(s).stack.length===0);
check('Invalid {[(])}', buildBalancedSteps('{[(])}'), s=>last(s).found===false);
check('Infix A+B*(C-D)', buildInfixToPostfixSteps('A+B*(C-D)'), s=>JSON.stringify(last(s).stats).replace(/\s/g,'').includes('ABCD-*+'));
check('Postfix 23*54*+', buildPostfixEvalSteps('23*54*+'), s=>last(s).stats.some(x=>x.label==='Result' && x.value==26));
check('NGE [4,5,2,10]', buildNextGreaterSteps('4, 5, 2, 10'), s=>JSON.stringify(last(s).stats).includes('5,10,10,-1'));
check('Stock span', buildStockSpanSteps('100, 80, 60, 70, 60, 75, 85'), s=>JSON.stringify(last(s).stats).includes('1,1,1,2,1,4,6'));
check('Daily temps', buildDailyTemperaturesSteps('73, 74, 75, 71, 69, 72, 76, 73'), s=>JSON.stringify(last(s).stats).includes('1,1,4,2,1,1,0,0'));
check('Largest rect', buildLargestRectangleSteps('2, 1, 5, 6, 2, 3'), s=>last(s).stats.some(x=>x.label==='Max area' && x.value==10));
check('Min stack ops', buildMinStackSteps('push 5, push 2, getMin, pop, getMin'), s=>s.some(x=>x.operation==='getMin' && JSON.stringify(x.stats).includes('"Min"')) && last(s).done);
check('Basic ops', buildBasicOpsSteps(''), s=>s.length>4);
check('Push/Pop', buildPushPopSteps('10,20,30'), s=>s.length>=7);
