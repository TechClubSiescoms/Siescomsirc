
import { Hero } from '../components/sections/Hero';
import { QuickInfoBar } from '../components/sections/QuickInfoBar';
import { About } from '../components/sections/About';
import { PublicationOpportunities } from '../components/sections/PublicationOpportunities';
import { Pillars } from '../components/sections/Pillars';
import { SubmissionProcess } from '../components/sections/SubmissionProcess';
import { Objectives } from '../components/sections/Objectives';
import { CallForPapers } from '../components/sections/CallForPapers';
import { Awards } from '../components/sections/Awards';
// import { Speakers } from '../components/sections/Speakers';
// import { Publications } from '../components/sections/Publications';
import { ImportantDates } from '../components/sections/ImportantDates';
import { Guidelines } from '../components/sections/Guidelines';
import { Committee } from '../components/sections/Committee';
import { Registration } from '../components/sections/Registration';
import { Contact } from '../components/sections/Contact';
import ConferencePeople from '../components/sections/Conference';
import BankDetails from '../components/sections/BankDetails';

export function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <QuickInfoBar />
      {/* <ConferencePeople /> */}
      <PublicationOpportunities/>
      <About />
      <Pillars />
      {/* <Objectives /> */}
      <CallForPapers />
      <Awards />
      <Guidelines />
      {/* <Publications /> */}
      <ImportantDates />
      <Committee />
      <Registration />
      {/* <BankDetails/> */}
      <Contact />
    </main>
  );
}

export default Home;

