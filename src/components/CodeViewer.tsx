import React, { useState } from 'react';

const CodeViewer: React.FC = () => {
  const [language, setLanguage] = useState<'python' | 'cpp' | 'java'>('python');

  const code = {
    python: `def traverse_array(values):
    for index, value in enumerate(values):
        print(f"index={index}, value={value}")`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void traverseArray(const vector<int>& values) {
  for (int index = 0; index < values.size(); index++) {
    cout << "index=" << index << ", value=" << values[index] << endl;
  }
}`,
    java: `public class ArrayTraversal {
  public static void traverseArray(int[] values) {
    for (int index = 0; index < values.length; index++) {
      System.out.println("index=" + index + ", value=" + values[index]);
    }
  }
}`,
  };

  return (
    <section className="panel rounded-3xl p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-neon-orange">Code Viewer</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Implementation Reference</h3>
          <p className="subtle-text mt-2 text-sm leading-6">Switch language views while keeping the same array traversal logic.</p>
        </div>

        <label className="text-sm text-slate-300">
          <span className="mb-2 block uppercase tracking-[0.25em] text-slate-glow">Language</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'python' | 'cpp' | 'java')}
            className="code-shell rounded-2xl px-4 py-2.5 text-white outline-none ring-0"
          >
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
        </label>
      </div>

      <div className="code-shell mt-6 overflow-hidden rounded-3xl">
        <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-neon-orange"></span>
          <span className="h-3 w-3 rounded-full bg-neon-green"></span>
          <span className="h-3 w-3 rounded-full bg-neon-blue"></span>
          <span className="ml-3 text-xs uppercase tracking-[0.26em] text-slate-400">{language}</span>
        </div>
        <pre className="overflow-x-auto p-5 text-sm leading-7 text-slate-100"><code>{code[language]}</code></pre>
      </div>
    </section>
  );
};

export default CodeViewer;
