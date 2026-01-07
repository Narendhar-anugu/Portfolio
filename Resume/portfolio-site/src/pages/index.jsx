import CTA from '../components/CTA'

export default function Home(){
  return (
    <section>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">I build secure, high-adoption Power Platform & SharePoint solutions</h1>
          <p className="mt-4 text-gray-700 dark:text-gray-300">I design Power Apps, Dataverse models, and serverless workflows that reduce manual effort and increase user adoption. I blend strong architecture, governance, and UX to deliver measurable business outcomes.</p>
          <div className="mt-6 flex gap-3">
            <CTA href="/projects">See projects</CTA>
            <a href="/resume" className="inline-block px-4 py-2 border rounded">View resume</a>
          </div>
          <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            <strong>Quick facts:</strong> 10+ years • PL-400, PL-200 • Dataverse, Power Apps, Power Automate
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h4 className="font-semibold">Highlights</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Improved UX by 20% and reduced support requests by 15% at Verizon</li>
            <li>Reduced process execution time by 40% with serverless automations</li>
            <li>Designed governance and ALM processes using Azure DevOps</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
