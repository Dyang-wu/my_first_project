import { useState, useEffect, useRef } from 'react';
import './GitHubHeatmap.css';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export function GitHubHeatmap() {
  const [data, setData] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [totalContributions, setTotalContributions] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchContributions() {
      try {
        const res = await fetch('https://github-contributions-api.deno.dev/Dyang-wu.json', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Failed');
        const json = await res.json();
        const contributions: ContributionDay[] = (json.contributions || []).map(
          (d: { date: string; contributionCount: number; contributionLevel: string }) => ({
            date: d.date,
            count: d.contributionCount,
            level: (['0', '1', '2', '3', '4'].indexOf(d.contributionLevel) || 0) as 0 | 1 | 2 | 3 | 4,
          }),
        );
        setData(contributions.slice(-364));
        setTotalContributions(json.totalContributions || contributions.reduce((s: number, d: ContributionDay) => s + d.count, 0));
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
      }
    }

    fetchContributions();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="heatmap heatmap--loading">
        <div className="heatmap__skeleton" />
        <div className="heatmap__skeleton" />
        <div className="heatmap__skeleton" />
        <div className="heatmap__skeleton" />
        <div className="heatmap__skeleton" />
        <div className="heatmap__skeleton" />
        <div className="heatmap__skeleton" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="heatmap heatmap--error">
        <span>GitHub 数据暂时无法加载</span>
        <a href="https://github.com/Dyang-wu" target="_blank" rel="noopener noreferrer">
          访问我的 GitHub →
        </a>
      </div>
    );
  }

  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const monthLabels: { label: string; weekIdx: number }[] = [];
  let lastMonth = '';
  weeks.forEach((week, idx) => {
    const d = new Date(week[0]?.date);
    if (d.getMonth() !== new Date(lastMonth || '2020-01').getMonth()) {
      const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
      monthLabels.push({ label: months[d.getMonth()], weekIdx: idx });
      lastMonth = week[0]?.date;
    }
  });

  const dayLabels = ['日', '一', '二', '三', '四', '五', '六'];

  return (
    <div className="heatmap" ref={containerRef}>
      <div className="heatmap__header">
        <span className="heatmap__total">
          {totalContributions.toLocaleString()} 次贡献
        </span>
        <a
          href="https://github.com/Dyang-wu"
          target="_blank"
          rel="noopener noreferrer"
          className="heatmap__username"
        >
          @Dyang-wu
        </a>
      </div>

      <div className="heatmap__grid-wrap">
        <div className="heatmap__months">
          <div className="heatmap__day-labels">
            {dayLabels.map((d, i) => (
              <span key={i} className="heatmap__day-label">{d}</span>
            ))}
          </div>
          <div className="heatmap__grid">
            <div className="heatmap__month-row">
              {monthLabels.map((m, i) => (
                <span
                  key={i}
                  className="heatmap__month-label"
                  style={{ gridColumnStart: m.weekIdx + 1 }}
                >
                  {m.label}
                </span>
              ))}
            </div>
            <div className="heatmap__weeks">
              {weeks.map((week, wi) => (
                <div key={wi} className="heatmap__week">
                  {week.map((day, di) => (
                    <div
                      key={di}
                      className={`heatmap__day heatmap__day--level-${day.level}`}
                      title={`${day.date}: ${day.count} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="heatmap__legend">
          <span className="heatmap__legend-label">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div key={level} className={`heatmap__day heatmap__day--level-${level} heatmap__legend-cell`} />
          ))}
          <span className="heatmap__legend-label">More</span>
        </div>
      </div>
    </div>
  );
}
