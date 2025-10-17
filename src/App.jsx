import React from 'react'
import JobCard from './components/Card'

const App = () => {

  const jobs = [
  {
    company: "Airbnb",
    logo: "https://cdn-icons-png.flaticon.com/128/4494/4494647.png",
    post: "5 days ago",
    title: "Junior UI/UX Designer",
    tags: ["Contract", "Remote"],
    salary: "$100/hr",
    location: "Delhi, India",
    saved: false,
  },
  {
    company: "Apple",
    logo: "https://cdn-icons-png.flaticon.com/128/2175/2175370.png",
    post: "1 week ago",
    title: "Graphic Designer",
    tags: ["Full-Time", "Flexible Schedule"],
    salary: "$85–120k",
    location: "Kerala, India",
    saved: true,
  },
  {
    company: "Google",
    logo: "https://cdn-icons-png.flaticon.com/128/300/300221.png",
    post: "3 days ago",
    title: "Frontend Developer",
    tags: ["Full-Time", "Hybrid"],
    salary: "$90–150k",
    location: "Bangalore, India",
    saved: false,
  },
  {
    company: "Microsoft",
    logo: "https://cdn-icons-png.flaticon.com/128/732/732221.png",
    post: "2 weeks ago",
    title: "Cloud Engineer",
    tags: ["Full-Time", "Remote"],
    salary: "$110–160k",
    location: "Hyderabad, India",
    saved: false,
  },
  {
    company: "Netflix",
    logo: "https://cdn-icons-png.flaticon.com/128/2504/2504929.png",
    post: "1 day ago",
    title: "Motion Graphics Artist",
    tags: ["Contract", "On-site"],
    salary: "$70/hr",
    location: "Los Angeles, USA",
    saved: true,
  },
  {
    company: "Amazon",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw3NZ4UF7h8AotI9h-451orxcq4RjUago82w&s",
    post: "2 days ago",
    title: "Data Analyst",
    tags: ["Full-Time", "Flexible Schedule"],
    salary: "$80–130k",
    location: "Seattle, USA",
    saved: false,
  },
  {
    company: "Tesla",
    logo: "data:image/png;base64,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",
    post: "6 days ago",
    title: "Software Engineer",
    tags: ["On-site", "Full-Time"],
    salary: "$100–170k",
    location: "Austin, USA",
    saved: true,
  },
  {
    company: "Adobe",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB/UlEQVR4Ae1WA6xdQRScb/89W9t2ULdBbdsKa9u2w9pu49QMiri227v7a/Mh3K+z9ylqJ5noYmbPHuE/AsGzYkhSAouVxJLcqPMhDZGCFhimCB6WEiMQKSjCNasBgZseICr84hKNDSGWjkCzSBjY59aAJhxFOKHzobAi/DREbPz9ilAK4YJDmJODCE+BRQgHPECcIjwP2ABBPwISESq0RG9WiOfAcJTeJSbZTinCO8bAlVDFa7HZLtFWEdZx72Sko04oBjbnWuuEJx4gJiMvKivCX8bEdgSD9wJSEb4wLXc6c00mvzspKIhA4QhMYn76S+dDEaNM+1vmw7RASy9aER4yPzwAA/eABEVQjImnHiAWbvGa0JE70WuBpjk0q1XsfCB0CST5TjA/u5/TtNNpqMglo0M47U48HeW5H2nCeMb4OTZyEtVgg6Wuv79KRf4QuuYG29RLU4T3zOl3WJI3XhEcxsCntxKCm/kj2ESSaOhidiyzRGFkbu6jHMIN5sPPSmByVvpzwkxKlY5ybGcUuJVTEsO/RvHO3UdGE05aVrbmyApNOMoLMRTYCANKoJtlZTsGE28lSijC7xDmvvYAccZ1xirCC25ley1Q2ky+JRYBOyXaZInCQkvUFpt93AnVgEPY5Tqq5sqm01DBH4FQqQkzc2hqo7hv/Nr45+EFTWat1/avYdEAAAAASUVORK5CYII=",
    post: "3 weeks ago",
    title: "Product Designer",
    tags: ["Full-Time", "Hybrid"],
    salary: "$95–140k",
    location: "San Francisco, USA",
    saved: false,
  },
  {
    company: "OpenAI",
    logo: "https://cdn-icons-png.flaticon.com/128/11865/11865326.png",
    post: "1 week ago",
    title: "AI Research Engineer",
    tags: ["Full-Time", "Remote"],
    salary: "$150–250k",
    location: "Global",
    saved: true,
  },
];


  return (
  <div className='min-h-screen flex flex-wrap justify-center items-start gap-10 p-10'>
    {jobs.map((job) => 
      <JobCard tags={job.tags} logo={job.logo} company={job.company} post={job.post} job={job.title} pay={job.salary} location={job.location}/>
    )}
  </div>
  )

}

export default App