import { useReveal } from '../hooks/useReveal';
import { schedule } from '../data/business';

export default function Schedule() {
  const revealRef = useReveal({ stagger: 50 });

  return (
    <section id="horarios" className="schedule">
      <div className="section-head">
        <span className="section-tag">Horarios Mayo</span>
        <h2 className="section-title">Sumate cuando quieras</h2>
      </div>
      <div className="schedule-list" ref={revealRef} data-reveal-group>
        {schedule.map((slot) => (
          <div key={slot.time} className="schedule-row">
            <span className="schedule-time">{slot.time}</span>
            <span className="schedule-days">{slot.days}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
