import type { TeamMember } from '../../content/team';

const PLACEHOLDER_PHOTO = '/images/team/placeholder.jpg';

export default function MemberCard({ member }: { member: TeamMember }) {
  const hasPhoto = Boolean(member.photo);

  return (
    <article>
      <img
        className="aspect-[4/3] w-full object-cover"
        src={member.photo ?? PLACEHOLDER_PHOTO}
        alt={hasPhoto ? member.name : ''}
        loading="lazy"
      />
      <h3 className="mt-3 text-lg font-semibold">{member.name}</h3>
      <p>{member.position}</p>
      <p>{member.major}</p>
    </article>
  );
}