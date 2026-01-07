export default function Resume(){
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Resume</h2>
        <a href="/Narendhar_Anugu_Resume.pdf" className="px-4 py-2 border rounded">Download PDF</a>
      </div>

      <div className="mt-6 bg-white dark:bg-gray-900 border rounded p-6 text-sm">
        <h3 className="font-semibold">Narendhar Anugu</h3>
        <div className="text-xs text-gray-600 dark:text-gray-400">Power Platform & SharePoint Developer</div>

        <section className="mt-4">
          <h4 className="font-semibold">Summary</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300">SharePoint Developer with over 10 years of experience in designing and developing enterprise-grade solutions, utilizing MVC, RESTful Services, and PowerShell. Proven expertise delivering scalable and secure applications with strong ALM and governance practices.</p>
        </section>

        <section className="mt-4">
          <h4 className="font-semibold">Skills</h4>
          <ul className="text-sm mt-2 list-disc list-inside">
            <li>Power Platform: Power Apps, Power Automate, Power BI, Dataverse, PCF</li>
            <li>.NET, React, REST APIs, Azure Logic Apps, Azure Functions</li>
            <li>SQL Server, Oracle, Data modeling, PowerShell, SSIS/SSRS</li>
          </ul>
        </section>

        <section className="mt-4">
          <h4 className="font-semibold">Experience</h4>
          <div className="mt-2 text-sm">
            <strong>Verizon — Power Apps Developer</strong> (Aug 2022 - Present)
            <ul className="list-disc list-inside mt-1">
              <li>Designed scalable Canvas & Model-Driven apps, improving UX by 20% and reducing support requests by 15%.</li>
              <li>Built Dataverse models & Power Automate flows integrated with .NET APIs; reduced process time by 40%.</li>
            </ul>

            <strong className="block mt-2">Tek Grove — Power Apps Developer</strong>
            <ul className="list-disc list-inside mt-1">
              <li>Delivered Power Apps and workflows; increased user adoption 25% and reduced costs 10%.</li>
            </ul>

            <strong className="block mt-2">Plumsoft — SQL/Power BI Developer</strong>
            <ul className="list-disc list-inside mt-1">
              <li>Designed database schemas and Power BI dashboards to visualize KPIs.</li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  )
}
