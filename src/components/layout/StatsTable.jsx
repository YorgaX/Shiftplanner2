import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";

export default function StatsTable() {
  const [stats, setStats] = useState({ total: 0, today: 0, week: 0 });

  useEffect(() => {
    async function trackVisit() {
      const todayStr = new Date().toDateString();
      const weekStr = getWeekString();

      // Only count once per session
      if (sessionStorage.getItem("visit_counted")) {
        const records = await base44.entities.VisitorStats.list();
        if (records.length > 0) setStats(records[0]);
        return;
      }
      sessionStorage.setItem("visit_counted", "true");

      const records = await base44.entities.VisitorStats.list();
      let record = records[0];

      if (!record) {
        record = await base44.entities.VisitorStats.create({ total: 0, today: 0, week: 0, last_date: "", last_week_date: "" });
      }

      const isNewDay = record.last_date !== todayStr;
      const isNewWeek = record.last_week_date !== weekStr;

      const updated = await base44.entities.VisitorStats.update(record.id, {
        total: (record.total || 0) + 1,
        today: isNewDay ? 1 : (record.today || 0) + 1,
        week: isNewWeek ? 1 : (record.week || 0) + 1,
        last_date: todayStr,
        last_week_date: weekStr,
      });

      setStats(updated);
    }

    trackVisit();
  }, []);

  function getWeekString() {
    const d = new Date();
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    return monday.toDateString();
  }

  return (
    <div className="mt-3 bg-white rounded-lg p-1 inline-block">
      <h4 className="font-display text-carnival-purple text-xs mb-1 uppercase tracking-wider">Návštěvnost</h4>
      <table className="text-xs">
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="text-gray-600 font-body py-0.5 pr-3 border-r border-gray-200">Celkem</td>
            <td className="text-right text-carnival-purple font-display font-bold pl-3">{stats.total}</td>
          </tr>
          <tr>
            <td className="text-gray-600 font-body py-0.5 pr-3 border-r border-gray-200">Týden</td>
            <td className="text-right text-carnival-purple font-display font-bold pl-3">{stats.week}</td>
          </tr>
          <tr>
            <td className="text-gray-600 font-body py-0.5 pr-3 border-r border-gray-200">Dnes</td>
            <td className="text-right text-carnival-purple font-display font-bold pl-3">{stats.today}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}