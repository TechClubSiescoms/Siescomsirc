// import {
//   organisingCommittee,
//   technicalProgrammeCommittee,
// } from '../../data/committee';

// import { SectionHeading } from '../ui/SectionHeading';
// import { Card } from '../ui/Card';
// import { Globe2, Phone } from 'lucide-react';

// function initials(name = '') {
//   return name
//     .split(' ')
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((part) => part[0])
//     .join('')
//     .toUpperCase();
// }

// function PersonCard({ person, featured = false, chair = false }) {
//   return (
//     <Card
//       className={`group relative flex h-full min-h-[320px] flex-col items-center overflow-hidden rounded-2xl border bg-white p-7 text-center transition-all duration-300 hover:-translate-y-2 ${
//         featured
//           ? 'border-[#E5A82B]/40 shadow-md hover:border-[#E5A82B] hover:shadow-xl'
//           : 'border-slate-200 shadow-sm hover:border-[#1F3589]/40 hover:shadow-xl'
//       }`}
//     >
//       {/* Top Accent */}
//       <div
//         className={`absolute inset-x-0 top-0 h-1 ${
//           featured
//             ? 'bg-gradient-to-r from-[#1F3589] via-[#E5A82B] to-[#1F3589]'
//             : 'bg-gradient-to-r from-[#1F3589]/70 to-[#E5A82B]/70'
//         }`}
//       />

//       {/* Profile Image */}
//       <div
//         className={`relative mb-6 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#1F3589] to-[#344FA6] ring-4 ring-slate-100 shadow-lg transition-transform duration-300 group-hover:scale-105 ${
//           chair
//             ? 'h-40 w-40'
//             : featured
//               ? 'h-36 w-36'
//               : 'h-32 w-32'
//         }`}
//       >
//         {person.photo ? (
//           <img
//             src={person.photo}
//             alt={person.name}
//             className="h-full w-full rounded-full object-cover"
//           />
//         ) : (
//           <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-white">
//             {initials(person.name)}
//           </div>
//         )}
//       </div>

//       {/* Name */}
//       <h3
//         className={`mb-3 font-bold leading-snug text-slate-900 ${
//           featured ? 'text-xl' : 'text-lg'
//         }`}
//       >
//         {person.name}
//       </h3>

    

//       {/* Designation */}
//       {person.designation && (
//         <p className="mt-3 text-sm leading-relaxed text-slate-500">
//           {person.designation}
//         </p>
//       )}

//       {/* Affiliation */}
//       {person.affiliation && (
//         <p className="mt-1 text-xs leading-relaxed text-slate-400">
//           {person.affiliation}
//         </p>
//       )}

//       {/* Country */}
//       {person.country && (
//         <div className="mt-3 flex items-center justify-center gap-1 text-xs text-slate-400">
//           <Globe2 size={13} />
//           {person.country}
//         </div>
//       )}

//       {/* Contact Number */}
//       {person.contact && (
//         <a
//           href={`tel:${person.contact.replace(/\s/g, '')}`}
//           className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#1F3589] transition-colors hover:text-[#E5A82B]"
//         >
//           <Phone size={15} />
//           <span>{person.contact}</span>
//         </a>
//       )}
//     </Card>
//   );
// }

// function MemberGrid({ people, layout = 'members' }) {
//   if (!people?.length) return null;

//   const gridClasses = {
//     chair: 'max-w-[380px] grid-cols-1',
//     convenors: 'max-w-[740px] grid-cols-1 sm:grid-cols-2',
//     members: 'max-w-[1120px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
//   };

//   const itemWidths = {
//     chair: 'max-w-[380px]',
//     convenors: 'max-w-[340px]',
//     members: 'max-w-[260px]',
//   };

//   return (
//     <div
//       className={`mx-auto grid w-full justify-items-center gap-6 sm:gap-7 ${gridClasses[layout]}`}
//     >
//       {people.map((person, index) => (
//         <div
//           key={person.id || person.name || index}
//           className={`w-full ${itemWidths[layout]}`}
//         >
//           <PersonCard
//             person={person}
//             featured={layout !== 'members'}
//             chair={layout === 'chair'}
//           />
//         </div>
//       ))}
//     </div>
//   );
// }

// export function Committee() {
//   const {
//     chairperson = [],
//     convenors = [],
//     jointConvenors = [],
//     patron = [],
//     members = [],
//   } = organisingCommittee;

//   const allConvenors = [...convenors, ...jointConvenors];
//   const allMembers = [...patron, ...members];

//   return (
//     <section
//       id="committee"
//       className="relative overflow-hidden bg-slate-50 py-16 sm:py-20"
//     >
//       {/* Background Decorations */}
//       <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#1F3589]/5 blur-3xl" />

//       <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-[#E5A82B]/5 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

//         {/* Main Heading */}
//         <SectionHeading
//           title="Organizing Committee"
//           subtitle="The distinguished team leading the vision, planning and execution of IC-BD 2027."
//         />

//         {/* Chairperson */}
//         {chairperson.length > 0 && (
//           <div className="mt-12">
//             <h3 className="mb-6 text-center text-xl font-bold text-[#1F3589] sm:text-2xl">
//               Conference Chairperson
//             </h3>

//             <MemberGrid
//               people={chairperson}
//               layout="chair"
//             />
//           </div>
//         )}

//         {/* Convenors */}
//         {allConvenors.length > 0 && (
//           <div className="mt-12">
//             <h3 className="mb-6 text-center text-xl font-bold text-[#1F3589] sm:text-2xl">
//               Conference Convenors
//             </h3>

//             <MemberGrid
//               people={allConvenors}
//               layout="convenors"
//             />
//           </div>
//         )}

//         {/* Members */}
//         {allMembers.length > 0 && (
//           <div className="mt-12">
//             <h3 className="mb-6 text-center text-xl font-bold text-[#1F3589] sm:text-2xl">
//               Members
//             </h3>

//             <MemberGrid
//               people={allMembers}
//               layout="members"
//             />
//           </div>
//         )}

//         {/* Technical Programme Committee */}
//         {technicalProgrammeCommittee?.length > 0 && (
//           <div className="mt-20">
//             <SectionHeading
//               title="Technical Programme Committee"
//               subtitle="An expert panel supporting the academic quality and research excellence of the conference."
//             />

//             <div className="mt-10">
//               <MemberGrid
//                 people={technicalProgrammeCommittee}
//                 layout="members"
//               />
//             </div>
//           </div>
//         )}

//         {/* Footer Watermark */}
//         <div className="pointer-events-none mt-16 select-none text-center">
//           <span className="text-4xl font-black tracking-widest text-[#1F3589]/5 sm:text-6xl">
//             IC-BD 2027
//           </span>
//         </div>

//       </div>
//     </section>
//   );
// }



import {
  organisingCommittee,
  technicalProgrammeCommittee,
} from '../../data/committee';

import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { Globe2, Phone } from 'lucide-react';

function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function PersonCard({ person, featured = false, chair = false }) {
  return (
    <Card
      className={`group relative flex h-full min-h-[280px] flex-col items-center overflow-hidden rounded-2xl border bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? 'border-[#E5A82B]/40 shadow-md hover:border-[#E5A82B] hover:shadow-xl'
          : 'border-slate-200 shadow-sm hover:border-[#1F3589]/40 hover:shadow-xl'
      }`}
    >
      {/* Top Accent */}
      <div
        className={`absolute inset-x-0 top-0 h-1 ${
          featured
            ? 'bg-gradient-to-r from-[#1F3589] via-[#E5A82B] to-[#1F3589]'
            : 'bg-gradient-to-r from-[#1F3589]/70 to-[#E5A82B]/70'
        }`}
      />

      {/* Profile Image */}
      <div
        className={`relative mb-4 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#1F3589] to-[#344FA6] ring-4 ring-slate-100 shadow-lg transition-transform duration-300 group-hover:scale-105 ${
          chair
            ? 'h-36 w-36'
            : featured
              ? 'h-32 w-32'
              : 'h-28 w-28'
        }`}
      >
        {person.photo ? (
          <img
            src={person.photo}
            alt={person.name}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-white">
            {initials(person.name)}
          </div>
        )}
      </div>

      {/* Name */}
      <h3
        className={`mb-2 font-bold leading-snug text-slate-900 ${
          featured ? 'text-lg' : 'text-base'
        }`}
      >
        {person.name}
      </h3>

      {/* Designation */}
      {person.designation && (
        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          {person.designation}
        </p>
      )}

      {/* Affiliation */}
      {person.affiliation && (
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          {person.affiliation}
        </p>
      )}

      {/* Country */}
      {person.country && (
        <div className="mt-2 flex items-center justify-center gap-1 text-xs text-slate-400">
          <Globe2 size={13} />
          {person.country}
        </div>
      )}

      {/* Contact Number */}
      {person.contact && (
        <a
          href={`tel:${person.contact.replace(/\s/g, '')}`}
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#1F3589] transition-colors hover:text-[#E5A82B]"
        >
          <Phone size={15} />
          <span>{person.contact}</span>
        </a>
      )}
    </Card>
  );
}

function MemberGrid({ people, layout = 'members' }) {
  if (!people?.length) return null;

  const gridClasses = {
    chair: 'max-w-[380px] grid-cols-1',
    convenors: 'max-w-[740px] grid-cols-1 sm:grid-cols-2',
    members: 'max-w-[1120px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  const itemWidths = {
    chair: 'max-w-[320px]',
    convenors: 'max-w-[290px]',
    members: 'max-w-[220px]',
  };

  return (
    <div
      className={`mx-auto grid w-full justify-items-center gap-5 sm:gap-6 ${gridClasses[layout]}`}
    >
      {people.map((person, index) => (
        <div
          key={person.id || person.name || index}
          className={`w-full ${itemWidths[layout]}`}
        >
          <PersonCard
            person={person}
            featured={layout !== 'members'}
            chair={layout === 'chair'}
          />
        </div>
      ))}
    </div>
  );
}

export function Committee() {
  const {
    chairperson = [],
    convenors = [],
    jointConvenors = [],
    patron = [],
    members = [],
  } = organisingCommittee;

  const allConvenors = [...convenors, ...jointConvenors];
  const allMembers = [...patron, ...members];

  return (
    <section
      id="committee"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#1F3589]/5 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-[#E5A82B]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Heading */}
        <SectionHeading
          title="Organizing Committee"
          subtitle="The distinguished team leading the vision, planning and execution of IC-BD 2027."
        />

        {/* Chairperson */}
        {chairperson.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-6 text-center text-xl font-bold text-[#1F3589] sm:text-2xl">
              Conference Chairperson
            </h3>

            <MemberGrid
              people={chairperson}
              layout="chair"
            />
          </div>
        )}

        {/* Convenors */}
        {allConvenors.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-6 text-center text-xl font-bold text-[#1F3589] sm:text-2xl">
              Conference Convenors
            </h3>

            <MemberGrid
              people={allConvenors}
              layout="convenors"
            />
          </div>
        )}

        {/* Members */}
        {allMembers.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-6 text-center text-xl font-bold text-[#1F3589] sm:text-2xl">
              Members
            </h3>

            <MemberGrid
              people={allMembers}
              layout="members"
            />
          </div>
        )}

        {/* Technical Programme Committee */}
        {technicalProgrammeCommittee?.length > 0 && (
          <div className="mt-20">
            <SectionHeading
              title="Technical Programme Committee"
              subtitle="An expert panel supporting the academic quality and research excellence of the conference."
            />

            <div className="mt-10">
              <MemberGrid
                people={technicalProgrammeCommittee}
                layout="members"
              />
            </div>
          </div>
        )}

        {/* Footer Watermark */}
        <div className="pointer-events-none mt-16 select-none text-center">
          <span className="text-4xl font-black tracking-widest text-[#1F3589]/5 sm:text-6xl">
            IC-BD 2027
          </span>
        </div>

      </div>
    </section>
  );
}
