const companyURL='https://agency-website-snowy-six.vercel.app/';
const services=[
 ['CRM Solutions','Keep track of leads, appointments and customer conversations.', ['Custom CRM development','CRM setup and customisation','Lead and pipeline management','Appointment and reminder automation','Data migration','Reports and dashboards','WhatsApp, email and SMS integration'],
 '<circle cx="120" cy="100" r="31"/><circle cx="120" cy="93" r="9"/><path d="M103 115q17-25 34 0M89 100H34V52M151 100h55v48M120 69V32h59M120 131v37H61"/><circle cx="34" cy="42" r="10"/><circle cx="206" cy="158" r="10"/><circle cx="189" cy="32" r="10"/><circle cx="51" cy="168" r="10"/>',
 '<circle cx="17" cy="32" r="7.5"/><circle class="svg-accent" cx="17" cy="32" r="2.4" fill="var(--r)" stroke="none"/><path d="M24.5 32H35M35 32c7 0 6 14 17 14"/><path class="svg-flow" d="M35 32c7 0 6-14 17-14" stroke="var(--r)"/><rect class="svg-lift" x="52" y="10" width="24" height="16" rx="3"/><path class="svg-lift" d="M58 18h12"/><rect x="52" y="38" width="24" height="16" rx="3"/><path d="M58 46h9"/>'],
 ['Software Development','Build software around the way your team works.', ['Custom business software','Billing, invoicing and inventory','Booking and appointment systems','Admin panels and web applications','Maintenance and support'],
 [0,38,76].map(y=>'<path transform="translate(0 '+y+')" d="M120 17L207 55 120 93 33 55Z M33 55v12l87 38 87-38V55 M120 93v12"/>').join(''),
 '<path class="svg-lift" d="M44 10L74 22L44 34L14 22Z"/><path class="svg-lift" d="M44 10L74 22L44 34" stroke="var(--r)"/><circle class="svg-accent" cx="44" cy="22" r="2.2" fill="var(--r)" stroke="none"/><path d="M19 34L44 44L69 34"/><path class="svg-drop" d="M19 44L44 54L69 44"/>'],
 ['Web Development','Take a website from its first layout through launch.', ['Business and corporate websites','Landing pages','E-commerce stores','Portfolios and personal websites','Course platforms with payments','Website redesign','Domain, hosting and deployment','Basic SEO, analytics and Meta Pixel'],
 '<rect x="18" y="26" width="204" height="148" rx="9"/><path d="M18 52H222M31 39h4m7 0h4m7 0h4M36 77h70M36 91h60M36 105h44M36 133h38v11H36zM131 72h73v81h-73zM131 153l73-81"/>',
 '<rect x="10" y="10" width="68" height="44" rx="4"/><path d="M10 20h68"/><circle cx="17" cy="15" r="1.1" fill="currentColor" stroke="none"/><circle cx="22.5" cy="15" r="1.1" fill="currentColor" stroke="none"/><path d="M18 29h20M18 35.5h15M18 42h11"/><rect class="svg-lift" x="45" y="26" width="25" height="20" rx="2" stroke="var(--r)"/><path class="svg-flow" d="M45 46l25-20" stroke="var(--r)" stroke-opacity=".6"/>'],
 ['Graphic Design','Give your brand a consistent look across print and digital.', ['Logo and brand identity','Brochures, flyers and posters','Business cards','Web and app UI/UX design','Banners and packaging'],
 '<path d="M26 151C33 -46 207 246 214 49 M26 151L33 22M214 49L207 178 M118 101l-15-34 17-40 17 40-15 34M120 27v36"/><circle cx="120" cy="67" r="4"/><circle cx="33" cy="22" r="5"/><circle cx="207" cy="178" r="5"/><rect x="20" y="145" width="12" height="12"/><rect x="208" y="43" width="12" height="12"/>',
 '<path d="M14 48C24 14 64 50 74 16"/><path class="svg-tilt" d="M22 18L66 46" stroke-dasharray="2.5 3"/><circle class="svg-tilt" cx="22" cy="18" r="2.2"/><circle class="svg-tilt" cx="66" cy="46" r="2.2"/><rect x="11" y="45" width="6" height="6" rx="1"/><rect x="71" y="13" width="6" height="6" rx="1"/><path d="M31 30C39 27 49 37 57 34" stroke="var(--r)"/><circle class="svg-accent" cx="44" cy="32" r="3.1" fill="var(--r)" stroke="none"/>']
];
const logos={
 0:'<circle r="82"/><circle r="79"/><path d="M0-54Q-48-52-48-34Q-48 12 0 46Q48 12 48-34Q48-52 0-54Z M-12-25v35 M12-25v35"/>',
 1:'<path d="M0-69C-22-49-52-59-52-45V3Q-52 47 0 67Q52 47 52 3V-45C52-59 22-49 0-69Z"/>',
 5:'<path d="M25-72C-5-96-45-67-34-34C-24-8 32 16 28 47Q26 75-3 84Q42 77 38 35C36 5-20-27-23-47C-27-77 10-83 25-63Z M-54-7H-35L-8 41 40-30H46L-7 45V84H-23V46Z"/>'
};
