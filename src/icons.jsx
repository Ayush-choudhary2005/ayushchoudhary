// 48-unit icons: ink outline, flat fills, one highlight in the accent colour.
const I = {
  about: <><path className="w" d="M9 5h22l8 8v30H9z" /><path className="a" d="M31 5v8h8z" /><path d="M15 21h18M15 28h18M15 35h11" /></>,
  experience: <><path className="a" d="M4 10h15l5 6h20v25H4z" /><path className="w" d="M4 21h40v20H4z" /><path d="M24 25l2 4 4 .5-3 3 .8 4.500-3.800-2-3.800 2 .8-4.500-3-3 4-.5z" /></>,
  resume: <><path className="a" d="M4 14h40v27H4z" /><path className="w" d="M4 14h40v13H4z" /><path d="M17 14V7h14v7M20 24h8v7h-8z" className="w" /></>,
  projects: <><path className="a" d="M4 10h15l5 6h20v25H4z" /><path className="w" d="M4 21h40v20H4z" /></>,
  readmes: <><path className="w" d="M9 4h22l8 8v32H9z" /><path className="a" d="M31 4v8h8z" /><path d="M16 33V21l5 6 5-6v12M33 21v12M30 30l3 3 3-3" /></>,
  'task-scheduler': <><circle className="w" cx="24" cy="24" r="19" /><path className="a" d="M24 24V5a19 19 0 0 1 19 19z" /><path d="M24 12v12l8 6" /></>,
  contact: <><path className="w" d="M4 10h40v29H4z" /><path className="a" d="M4 10l20 17 20-17z" /></>,
  terminal: <><path className="k" d="M4 7h40v34H4z" /><path className="l" d="M12 17l8 7-8 7M24 32h12" /></>,
  'api-security': <><path className="w" d="M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z" /><path className="a" d="M24 4v40C15 40 7 34 7 23V10z" /><path d="M16 23l6 6 11-12" /></>,
  'info-social': <><rect className="a" x="15" y="4" width="26" height="34" rx="3" /><rect className="w" x="7" y="10" width="26" height="34" rx="3" /><path d="M13 19h14M13 26h14M13 33h7" /></>,
  'bond-engine': <><path className="w" d="M5 5h38v38H5z" /><path className="a" d="M5 12c12 2 14 21 38 23v8H5z" /><path d="M5 12c12 2 14 21 38 23" /></>,
  'document-summary': <><path className="w" d="M7 4h26v40H7z" /><path className="a" d="M12 19h16v7H12z" /><path d="M13 12h14M13 34h9" /><circle className="w" cx="33" cy="32" r="8" /><path d="M39 38l6 6" /></>,
  collabflow: <><path className="w" d="M4 6h40v36H4zM17.500 6v36M30.500 6v36" /><path className="a" d="M7 11h7v9H7zM21 11h7v16h-7zM34 11h7v7h-7z" /></>,
  'rfm-segmentation': <><circle className="w" cx="23" cy="25" r="19" /><path className="a" d="M23 25V6a19 19 0 0 1 17 27z" /><path d="M23 25L9 38" /></>,
}
export const Icon = ({ name }) => <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">{I[name]}</svg>
