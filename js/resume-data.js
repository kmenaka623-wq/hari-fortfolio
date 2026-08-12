/* ==========================================
   RESUME DATA & PRINTABLE RESUME BUILDER
   ========================================== */

export const resumeData = {
  name: "K. HARISRI",
  title: "Medical Laboratory Technician (DMLT)",
  phone: "9952063745",
  email: "Kmenaga623@gmail.com",
  location: "Mayiladuthurai, Tamil Nadu",
  languages: ["Tamil"],
  summary: "Dedicated DMLT professional with practical exposure to hospital and laboratory environments, committed to accurate laboratory support, responsible sample handling, patient care, and continuous professional development.",
  education: [
    {
      degree: "Diploma in Medical Laboratory Technology (DMLT)",
      institution: "Vedha Community College",
      period: "Completed"
    },
    {
      degree: "Higher Secondary / School Education",
      institution: "Government Girls' Higher Secondary School, Cheinpalis",
      period: "2018 – 2019"
    }
  ],
  experience: [
    {
      role: "Practical Exposure & Laboratory Support",
      organization: "Murugan Lab",
      period: "2024",
      details: [
        "Practical laboratory exposure, sample collection & handling protocols.",
        "Assisted senior technicians in routine diagnostic tests and equipment maintenance.",
        "Maintained strict hygiene standards and specimen logging."
      ]
    },
    {
      role: "Hospital Exposure & Patient Support",
      organization: "Ambu Hospital",
      period: "2023",
      details: [
        "Clinical hospital environment exposure and patient care support.",
        "Supported ward sample coordination and laboratory liaison."
      ]
    },
    {
      role: "Hospital & Laboratory Environment Exposure",
      organization: "Bathmapriya Hospital",
      period: "Chennai",
      details: [
        "Assisted in clinical workflow, specimen preparation, and patient care management.",
        "Observed hospital safety protocols and emergency diagnostic routing."
      ]
    }
  ],
  skills: [
    "DMLT Laboratory Knowledge",
    "Basic Laboratory Procedures",
    "Sample Handling & Collection",
    "Laboratory Assistance",
    "Patient-Care Support",
    "Hospital Laboratory Environment",
    "Professional Responsibility",
    "Teamwork & Quick Learning"
  ]
};

export function generateResumeHTML() {
  return `
    <div class="resume-doc">
      <div class="resume-header" style="display: flex; justify-content: space-between; align-items: center; gap: 1.5rem;">
        <div style="flex: 1;">
          <h1 class="resume-name">${resumeData.name}</h1>
          <div class="resume-role">${resumeData.title}</div>
          <div class="resume-contact-line">
            <span><strong>Phone:</strong> ${resumeData.phone}</span>
            <span><strong>Email:</strong> ${resumeData.email}</span>
            <span><strong>Location:</strong> ${resumeData.location}</span>
            <span><strong>Languages:</strong> ${resumeData.languages.join(', ')}</span>
          </div>
        </div>
        <div style="flex-shrink: 0;">
          <img src="assets/profile.jpg" alt="${resumeData.name}" style="width: 95px; height: 115px; object-fit: cover; border-radius: 8px; border: 2px solid #0284C7; box-shadow: 0 4px 12px rgba(2, 132, 199, 0.15);">
        </div>
      </div>

      <div class="resume-section-title">Professional Summary</div>
      <p style="margin-bottom: 1.25rem; line-height: 1.6; color: #334155;">${resumeData.summary}</p>

      <div class="resume-section-title">Education</div>
      ${resumeData.education.map(edu => `
        <div class="resume-item">
          <div class="resume-item-title">${edu.degree}</div>
          <div class="resume-item-sub">${edu.institution} | ${edu.period}</div>
        </div>
      `).join('')}

      <div class="resume-section-title">Work Experience & Practical Exposure</div>
      ${resumeData.experience.map(exp => `
        <div class="resume-item">
          <div class="resume-item-title">${exp.role} — <strong>${exp.organization}</strong> (${exp.period})</div>
          <ul style="margin-left: 1.25rem; margin-top: 0.35rem; color: #475569;">
            ${exp.details.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      `).join('')}

      <div class="resume-section-title">Core Laboratory & Healthcare Skills</div>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${resumeData.skills.map(s => `<span style="background: #F1F5F9; color: #0284C7; padding: 0.25rem 0.65rem; border-radius: 4px; font-weight: 600; font-size: 0.85rem;">${s}</span>`).join('')}
      </div>

      <div class="resume-section-title" style="margin-top: 1.75rem;">Color-Coding Safety Knowledge</div>
      <p style="font-size: 0.875rem; color: #64748B;">Trained in hospital & laboratory color-coding protocols: Blue (Role & General Info), Green (Safety & Patient Care), Red (Urgent/Critical Alerts), Yellow (Caution & Laboratory Warnings).</p>
    </div>
  `;
}

if (typeof window !== 'undefined') {
  window.resumeData = resumeData;
  window.generateResumeHTML = generateResumeHTML;
}
