import { team } from '../../content/team';
import MemberCard from './MemberCard';

export default function EboardGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {team.map(member => (
        <MemberCard key={member.position} member={member} />
      ))}
    </div>
  );
}