import React from 'react';
import CodeTabs from '../../../components/CodeTabs';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import ArrayCanvas from '../../../components/viz/ArrayCanvas';
import GrowthChart from '../../../components/viz/GrowthChart';
import MemoryLab from '../../../components/viz/MemoryLab';
import OperationLab from '../../../components/viz/OperationLab';
import { Formula, PropertyChips, SectionHeading } from '../../../components/lesson/LessonUI';
import { basicsCode, memoryCode, operationsCode } from '../code';

export const IntroductionLesson: React.FC = () => (
  <AutoSlideDeck labels={['Array visual', 'Index math', 'Code']}>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_190px]">
      <section className="panel rounded-3xl p-5">
        <SectionHeading kicker="Array" title="One block, numbered slots" />
        <div className="mt-5">
          <ArrayCanvas
            array={[92, 78, 85, 66, 90]}
            states={['default', 'default', 'active', 'default', 'default']}
            pointers={[{ index: 2, label: 'scores[2]', tone: 'blue' }]}
          />
        </div>
        <p className="subtle-text mt-4 text-xs leading-5">
          Index 2 holds 85. The last valid index is 4, not 5.
        </p>

        <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.03] p-3">
          <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-slate-500">
            <span>Contiguous memory</span>
            <span>base 0x1000 · 4 bytes each</span>
          </div>
          <div className="mt-2 flex gap-1">
            {[92, 78, 85, 66, 90].map((value, index) => (
              <div key={index} className="flex-1 rounded-lg border border-white/8 bg-dark-900/60 px-1 py-2 text-center">
                <p className="font-mono text-[11px] text-slate-200">{value}</p>
                <p className="mt-1 font-mono text-[8px] text-slate-500">
                  0x{(4096 + index * 4).toString(16).toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
        {[
          { label: 'Storage', value: 'Contiguous', tone: 'text-neon-blue' },
          { label: 'Elements', value: 'Same type', tone: 'text-neon-green' },
          { label: 'First index', value: '0', tone: 'text-neon-orange' },
        ].map((item) => (
          <div key={item.label} className="panel-muted rounded-2xl p-3">
            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
            <p className={`mt-1 text-sm font-semibold ${item.tone}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </div>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Index math" title="A[i] is one calculation away" />
      <div className="mt-4">
        <Formula caption="B = base address, i = index, s = bytes per element.">
          Address(A[i]) = B + (i × s)
        </Formula>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {[
          { label: 'Base', value: '4096' },
          { label: 'Element size', value: '4 bytes' },
          { label: 'A[3]', value: '4096 + 12 = 4108' },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-3">
            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
            <p className="mt-1 font-mono text-xs text-slate-200">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Access', value: 'O(1)', tone: 'green' },
            { label: 'Formula', value: 'base + i × size', tone: 'blue' },
          ]}
        />
      </div>
    </section>

    <div className="space-y-3">
      <SectionHeading kicker="Code" title="The same idea in three languages" />
      <CodeTabs
        snippets={basicsCode}
        note="Python lists, C++ vectors and Java arrays all use zero-based indexing and contiguous storage."
      />
    </div>
  </AutoSlideDeck>
);

export const TypesLesson: React.FC = () => (
  <AutoSlideDeck labels={['Traits', 'Static vs dynamic', 'Dimensions']}>
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Traits" title="What makes an array an array?" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Indexed', body: 'Every slot has a numeric position.', tone: 'text-neon-blue' },
          { title: 'Same type', body: 'Each element uses the same byte size.', tone: 'text-neon-green' },
          { title: 'Contiguous', body: 'Slots sit side by side with no gaps.', tone: 'text-neon-orange' },
          { title: 'Fixed classic size', body: 'A native array cannot grow in place.', tone: 'text-neon-blue' },
          { title: 'Direct address', body: 'The CPU computes A[i] without scanning.', tone: 'text-neon-green' },
          { title: 'Order matters', body: 'Position is part of the stored data.', tone: 'text-neon-orange' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <p className={`text-sm font-semibold ${item.tone}`}>{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="grid gap-4 md:grid-cols-2">
      <div className="panel rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-neon-blue">Static array</p>
          <span className="rounded-full border border-white/10 px-2 py-1 text-[9px] text-slate-400">length locked</span>
        </div>
        <div className="mt-4 flex gap-1">
          {Array.from({ length: 6 }).map((_, index) => (
            <span key={index} className="h-9 flex-1 rounded-lg border border-neon-blue/30 bg-neon-blue/15" />
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-400">6 slots reserved. No spare capacity.</p>
        <p className="mt-2 font-mono text-[10px] text-slate-500">Java int[] · C++ int[6]</p>
      </div>

      <div className="panel rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-neon-green">Dynamic array</p>
          <span className="rounded-full border border-neon-green/20 bg-neon-green/10 px-2 py-1 text-[9px] text-neon-green">
            size 4 / capacity 8
          </span>
        </div>
        <div className="mt-4 flex gap-1">
          {Array.from({ length: 8 }).map((_, index) => (
            <span
              key={index}
              className={`h-9 flex-1 rounded-lg border ${
                index < 4
                  ? 'border-neon-green/30 bg-neon-green/15'
                  : 'border-dashed border-white/10 bg-white/[0.02]'
              }`}
            />
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-400">When full, it allocates a bigger block and copies.</p>
        <p className="mt-2 font-mono text-[10px] text-slate-500">Python list · C++ vector · Java ArrayList</p>
      </div>
    </section>

    <section className="grid gap-4 md:grid-cols-3">
      <div className="panel rounded-3xl p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neon-blue">1D</p>
        <div className="mt-4 flex gap-1">
          {[10, 20, 30, 40].map((value) => (
            <span key={value} className="flex h-9 flex-1 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[10px] text-slate-300">
              {value}
            </span>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] text-slate-500">A[i]</p>
      </div>

      <div className="panel rounded-3xl p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neon-green">2D</p>
        <div className="mt-4 grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }).map((_, index) => (
            <span key={index} className="flex h-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[10px] text-slate-400">
              {index}
            </span>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] text-slate-500">M[row][col]</p>
      </div>

      <div className="panel rounded-3xl p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neon-orange">3D</p>
        <div className="relative mt-4 h-[110px]">
          {[0, 1, 2].map((layer) => (
            <div
              key={layer}
              className="absolute grid w-[62px] grid-cols-2 gap-1 rounded-lg border border-neon-orange/25 bg-dark-900/90 p-1"
              style={{ top: layer * 18, left: layer * 18, zIndex: 3 - layer, opacity: 1 - layer * 0.12 }}
            >
              {Array.from({ length: 4 }).map((_, index) => (
                <span key={index} className="h-5 rounded-[4px] border border-neon-orange/30 bg-neon-orange/12" />
              ))}
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] text-slate-500">T[depth][row][col]</p>
      </div>
    </section>
  </AutoSlideDeck>
);

export const MemoryLesson: React.FC = () => (
  <AutoSlideDeck labels={['Memory street', 'Address math', 'Code']}>
    <MemoryLab />

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Address math" title="Jump straight to the byte" />
      <p className="subtle-text mt-2 text-xs leading-5">
        Multiply the index by the element size, then add the base address.
      </p>
      <div className="mt-4">
        <Formula caption="B = base address, i = index, s = bytes per element.">
          Address(A[i]) = B + (i × s)
        </Formula>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {[
          { label: 'Base', value: '4096 (0x1000)' },
          { label: 'Element size', value: '4 bytes' },
          { label: 'A[3]', value: '4096 + 12 = 4108' },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-3">
            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
            <p className="mt-1 font-mono text-xs text-slate-200">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Access', value: 'O(1)', tone: 'green' },
            { label: 'Storage', value: 'contiguous', tone: 'blue' },
            { label: 'Row-major offset', value: 'row × C + col', tone: 'orange' },
          ]}
        />
      </div>
    </section>

    <div className="space-y-3">
      <SectionHeading kicker="Code" title="Address calculation in practice" />
      <CodeTabs
        snippets={memoryCode}
        note="Python does not expose raw array addresses; the Python example models the formula instead."
      />
    </div>
  </AutoSlideDeck>
);

export const OperationsLesson: React.FC = () => (
  <AutoSlideDeck labels={['Operation lab', 'Costs', 'Code']}>
    <OperationLab />

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Costs" title="Which operations move data?" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Access', cost: 'O(1)', body: 'Read one slot directly.', tone: 'text-neon-green' },
          { title: 'Update', cost: 'O(1)', body: 'Overwrite one slot.', tone: 'text-neon-green' },
          { title: 'Traversal', cost: 'O(n)', body: 'Visit every slot once.', tone: 'text-neon-blue' },
          { title: 'Search', cost: 'O(n)', body: 'Scan until the value is found.', tone: 'text-neon-blue' },
          { title: 'Insert / delete', cost: 'O(n)', body: 'Shift neighbors to open or close a gap.', tone: 'text-neon-orange' },
          { title: 'Append (dynamic)', cost: 'amortized O(1)', body: 'Occasional resize, usually one write.', tone: 'text-neon-green' },
        ].map((item) => (
          <div key={item.title} className="panel-muted rounded-2xl p-4">
            <div className="flex items-center justify-between gap-2">
              <p className={`text-sm font-semibold ${item.tone}`}>{item.title}</p>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 font-mono text-[9px] text-slate-300">
                {item.cost}
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>
    </section>

    <div className="space-y-3">
      <SectionHeading kicker="Code" title="All five operations in three languages" />
      <CodeTabs
        snippets={operationsCode}
        note="Python hides the shifting inside insert() and pop(); the C++ and Java versions show the movement explicitly."
      />
    </div>
  </AutoSlideDeck>
);

export const ComplexityLesson: React.FC = () => (
  <AutoSlideDeck labels={['Growth', 'Costs', 'Append']}>
    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Growth" title="Compare the curves" />
      <div className="mt-4">
        <GrowthChart />
      </div>
      <p className="subtle-text mt-3 text-xs leading-5">
        Binary search grows slowly, linear search grows with n, and nested loops explode.
      </p>
    </section>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Costs" title="Array operations at a glance" />
      <div className="mt-4">
        <PropertyChips
          items={[
            { label: 'Access', value: 'O(1)', tone: 'green' },
            { label: 'Update', value: 'O(1)', tone: 'green' },
            { label: 'Search', value: 'O(n)', tone: 'blue' },
            { label: 'Insert / delete', value: 'O(n)', tone: 'orange' },
            { label: 'Append', value: 'amortized O(1)', tone: 'green' },
          ]}
        />
      </div>
      <p className="subtle-text mt-4 text-xs leading-5">
        Middle insertion and deletion shift every following element, so the work grows with n.
      </p>
    </section>

    <section className="panel rounded-3xl p-5">
      <SectionHeading kicker="Append" title="Why resizing stays cheap" />
      <div className="mt-4 space-y-2">
        {[1, 2, 4, 8, 16].map((size) => (
          <div key={size} className="flex items-center gap-3">
            <span className="w-8 text-right font-mono text-[10px] text-slate-500">{size}</span>
            <div className="flex gap-1">
              {Array.from({ length: size }).map((_, index) => (
                <span key={index} className="h-3.5 w-3.5 rounded-[3px] border border-neon-green/25 bg-neon-green/15" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="subtle-text mt-4 text-xs leading-5">
        Capacity doubles: 1 → 2 → 4 → 8 → 16. Total copying stays O(n), so each append averages O(1).
      </p>
    </section>
  </AutoSlideDeck>
);
