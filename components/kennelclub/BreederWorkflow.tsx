import RequestJourney from './RequestJourney';
import { PawPrint, Users, FileCheck, CreditCard, Layers, CheckCircle, Clock } from 'lucide-react';

export default function BreederWorkflow({ locale }: { locale: 'pl' | 'en' }) {
  const pl=locale==='pl';
  const t=(a:string,b:string)=>pl?a:b;
  const steps=[
    {icon:Users,title:t('Własne konto hodowcy','Individual breeder account'),body:t('Biuro nadaje dostęp do hodowli. Hodowca widzi własne zwierzęta, mioty, wnioski i opłaty. Może zarządzać zespołem hodowli zgodnie z uprawnieniami.','The office grants kennel access. Breeders see their animals, litters, requests and charges, and manage their kennel team according to permissions.')},
    {icon:PawPrint,title:t('Dodawanie psów i kotów','Adding dogs and cats'),body:t('Hodowca może dodać zwierzę do własnej hodowli, uzupełnić dane oraz numer rejestracyjny. Rejestr i dostępne gatunki zależą od konfiguracji związku.','Breeders can add an animal to their kennel and enter its details and registration number. Registry and available species depend on the association configuration.')},
    {icon:Layers,title:t('Zgłaszanie miotów i szczeniąt','Registering litters and puppies'),body:t('Hodowca zgłasza miot, podając jego dane i liczbę szczeniąt. Dane poszczególnych szczeniąt oraz wnioski o dokumenty obsługiwane są zgodnie z procesem rejestracji danego związku.','Breeders submit litter details and puppy counts. Individual puppy records and document requests follow the association’s registration process.')},
    {icon:FileCheck,title:t('Wnioski o rodowody i dokumenty','Pedigree and document requests'),body:t('Zamiast wysyłać skany e-mailem, hodowca wybiera usługę w panelu, uzupełnia wymagane dane i załączniki oraz składa wniosek. Biuro weryfikuje wniosek i wystawia dokument.','Instead of emailing scans, breeders select a service, provide the required information and attachments, and submit a request. The office verifies it and issues the document.')},
    {icon:CreditCard,title:t('Opłaty i płatność od razu','Charges and immediate payment'),body:t('Po naliczeniu opłaty przez biuro hodowca może ją od razu opłacić w panelu BLIK-iem lub kartą przez KsięgaI Pay, jeśli związek aktywował płatności online. Nie musi wysyłać potwierdzenia przelewu.','Once a charge is issued by the office, breeders can pay immediately in the portal using BLIK or card through KsięgaI Pay, if the association has activated online payments.')},
    {icon:CheckCircle,title:t('Status wniosku i dokumentu','Request and document status'),body:t('Hodowca sprawdza status wniosku i historię wpłat bez kontaktowania się z biurem. Zatwierdzanie i wystawianie oficjalnych dokumentów pozostaje po stronie uprawnionych osób w związku.','Breeders check request status and payment history without contacting the office. Official approval and document issuance remain with authorized association staff.')}
  ];
  return <section id="panel-hodowcy" className="py-20 border-y border-white/10">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center mb-12"><p className="text-sm font-bold uppercase tracking-widest text-kennelclub-300 mb-3">{t('Panel hodowcy','Breeder portal')}</p><h2 className="text-3xl md:text-5xl font-bold text-white mb-5">{t('Od miotu do rodowodu. Bez zbędnych telefonów i przelewów.','From litter to pedigree, without unnecessary calls and bank transfers.')}</h2><p className="text-lg text-gray-300">{t('Hodowca obsługuje sprawy swojej hodowli samodzielnie, a biuro zachowuje kontrolę nad rejestrem i dokumentami.','Breeders manage their kennel workflows while the office retains control of the official registry and documents.')}</p></div>
      <div className="grid lg:grid-cols-[1fr_1.15fr] gap-8 max-w-6xl mx-auto items-start">
        <div className="space-y-5">{steps.map(({icon:Icon,title,body},i)=><article key={title} className="flex items-start gap-4"><div className="shrink-0 rounded-xl bg-kennelclub-900/50 border border-kennelclub-400/30 p-3"><Icon className="h-5 w-5 text-kennelclub-300"/></div><div><h3 className="text-lg font-semibold text-white">{i+1}. {title}</h3><p className="text-sm leading-relaxed text-gray-300 mt-1">{body}</p></div></article>)}</div>
        <div data-agent-exclude className="min-w-0 lg:sticky lg:top-24"><RequestJourney locale={locale}/></div>
      </div>
    </div>
  </section>;
}
