export default function About(){
  return (
    <section>
      <h2 className="text-2xl font-semibold">About</h2>
      <p className="mt-4 text-sm">I’m Narendhar Anugu, a SharePoint & Power Platform developer with over 10 years of experience designing enterprise-grade solutions. I focus on building secure, scalable Power Apps, Dataverse models, and serverless automations that improve productivity and adoption. I combine strong architecture and governance with a user-first approach to deliver measurable outcomes.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold">Education</h4>
          <ul className="text-sm mt-2">
            <li>MS, Computer Science — University of the Cumberlands (US)</li>
            <li>BTech, Computer Science — Jawaharlal Nehru Technological University (India)</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Certifications</h4>
          <ul className="text-sm mt-2">
            <li>Microsoft Certified: Power Platform Developer Associate (PL-400)</li>
            <li>Microsoft Power Platform Functional Consultant (PL-200)</li>
            <li>Microsoft Power Platform Fundamentals (PL-900)</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
