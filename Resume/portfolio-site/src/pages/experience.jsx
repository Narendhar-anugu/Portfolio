export default function Experience(){
  return (
    <section>
      <h2 className="text-2xl font-semibold">Experience</h2>
      <div className="mt-6 space-y-8">
        <div>
          <h3 className="font-semibold">Power Apps Developer — Verizon</h3>
          <div className="text-sm text-gray-600 dark:text-gray-400">Aug 2022 – Present</div>
          <ul className="mt-2 list-disc list-inside text-sm">
            <li>Designed & developed Canvas and Model-Driven apps; improved UX by 20% and reduced support requests 15%.</li>
            <li>Built Dataverse models and dataflows; implemented Power Automate flows integrated with .NET APIs, reducing process time by 40%.</li>
            <li>Automated tasks with PowerShell, reducing manual effort by 30%.</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Power Apps Developer — Tek Grove</h3>
          <div className="text-sm text-gray-600 dark:text-gray-400">Sep 2019 – Dec 2021</div>
          <ul className="mt-2 list-disc list-inside text-sm">
            <li>Delivered Canvas & Model-Driven apps and complex Power Automate workflows; increased user adoption 25% and reduced costs 10%.</li>
            <li>Integrated Power Apps with external data sources and designed SharePoint solutions using MVC.</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">SQL / Power BI Developer — Plumsoft</h3>
          <div className="text-sm text-gray-600 dark:text-gray-400">Jun 2015 – Aug 2019</div>
          <ul className="mt-2 list-disc list-inside text-sm">
            <li>Designed database schemas and built Power BI dashboards and SSRS reports to visualize business KPIs.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
